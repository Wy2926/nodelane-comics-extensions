// SPDX-License-Identifier: GPL-3.0-only
// NodeLane funbe; corresponding source: sources/funbe/0.2.0/
const DefaultExtension = (() => {
// SPDX-License-Identifier: GPL-3.0-only
function check(condition, message) {
  if (!condition) throw Error(message);
}

function text(element) {
  return (element?.text || '').replace(/\s+/g, ' ').trim();
}

function httpUrl(value, base = ORIGIN + '/') {
  check(typeof value === 'string' && value.trim(), '图片或链接地址缺失');
  let url = value.trim();
  check(!/[\u0000-\u001f\\]/.test(url), '链接地址无效');
  const origin = /^https?:\/\/[^/?#]+/i.exec(base)[0];
  if (url.startsWith('//')) url = base.split(':')[0] + ':' + url;
  else if (url.startsWith('/')) url = origin + url;
  else if (url.startsWith('?')) url = base.split(/[?#]/)[0] + url;
  else if (!/^[a-z][a-z\d+.-]*:/i.test(url)) url = base.split(/[?#]/)[0].replace(/[^/]*$/, '') + url;
  const parts = /^(https?:\/\/[^/?#@\s]+)([^?#]*)(.*)$/i.exec(url);
  check(parts, '链接不是有效的 HTTP(S) 地址');
  // QuickJS 没有浏览器 URL；只规整路径段，保留已编码字符、查询顺序及图片签名。
  const segments = [];
  for (const segment of (parts[2] || '/').slice(1).split('/')) {
    if (segment === '..') segments.pop();
    else if (segment !== '.') segments.push(segment);
  }
  return (parts[1] + '/' + segments.join('/') + parts[3]).replace(/[^\x00-\x7f]+| /gu, encodeURI);
}

function siteLink(value, pathPattern) {
  const url = httpUrl(value).split('#')[0];
  check(url.startsWith(ORIGIN + '/') && pathPattern.test(url.slice(ORIGIN.length).split('?')[0]),
    '链接不属于当前来源或页面类型不符');
  return url;
}

function checkCanonical(doc, url) {
  const canonical = doc.selectFirst('link[rel="canonical"]').attr('href');
  check(canonical && httpUrl(canonical, url).split('?')[0] === url.split('?')[0], '返回的页面与请求的作品或章节不符');
}

function uploadDate(value) {
  const time = Date.parse(value || '');
  return Number.isFinite(time) && time > 0 ? String(time) : '';
}

function checkPage(page) {
  check(Number.isSafeInteger(page) && page > 0, '页码无效');
}

class HttpSource extends MProvider {
  constructor() { super(); this.client = new Client({timeout:25, connectTimeout:10}); }
  get supportsLatest() { return true; }
  getHeaders() { return {Referer:ORIGIN + '/'}; }

  async read(url, headers = {}) {
    const {statusCode, headers:responseHeaders, body} = await this.client.get(url, {...this.getHeaders(), ...headers});
    check(statusCode !== 429, '源站限流，请稍后重试');
    const challenge = Object.entries(responseHeaders || {}).some(([k,v]) => k.toLowerCase() === 'cf-mitigated' && v === 'challenge');
    check(!challenge && !/<title>\s*Just a moment|id=["']challenge-form["']/i.test(body), '请在 App 内置浏览器完成网站验证后重试');
    check(statusCode !== 401 && statusCode !== 403, '源站拒绝访问，请在来源网页核对权限');
    check(statusCode === 200, '源站请求失败（HTTP ' + statusCode + '）');
    check(typeof body === 'string', '源站响应格式无效');
    return body;
  }

  async html(url) {
    const body = await this.read(url);
    check(/<\/html\s*>/i.test(body), '源站 HTML 页面不完整');
    return new Document(body);
  }

  async json(url) {
    const body = await this.read(url, {Accept:'application/json', 'X-Requested-With':'XMLHttpRequest'});
    try { return JSON.parse(body); } catch { throw Error('源站未返回有效 JSON'); }
  }
}

// SPDX-License-Identifier: GPL-3.0-only
const ORIGIN = 'https://012.funbe.org';
const BOOK = /^\/(?![^/]*\.html$)[^/]+$/i;
const CHAPTER = /^\/[^/]+\.html$/i;
const DAYS = ['0','1','2','3','4','5','6','7'];

function funLink(value, pattern) {
  // 部分韩文版名含 [완전판]；卡片使用原字符，canonical 和 HTTP 请求使用转义后的路径。
  return siteLink(value, pattern).replace(/^[^?]+/, path => path.replace(/[\[\]]/g, encodeURIComponent));
}

function cards(container) {
  return container.select('.section-item').map(card => {
    const a = card.selectFirst('.section-item-title a'), img = card.selectFirst('.section-item-photo img');
    const name = text(a), cover = img.attr('data-src') || img.attr('src');
    check(name, '作品卡片缺少标题');
    return {name, link:funLink(a.attr('href'), BOOK), imageUrl:cover ? httpUrl(cover) : ''};
  });
}

function decodeFrames(encoded) {
  // 阅读器把 UTF-8 图片标签作为 Base64 常量下发；不执行页面脚本。
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  check(/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded), '正文图片数据损坏');
  let bytes = '', n = 0, bits = 0;
  for (const char of encoded.replace(/=+$/, '')) {
    n = (n << 6) | alphabet.indexOf(char);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes += '%' + ((n >>> bits) & 255).toString(16).padStart(2, '0');
    }
  }
  try { return decodeURIComponent(bytes); } catch { throw Error('正文图片数据不是 UTF-8'); }
}

class Funbe extends HttpSource {
  browserMangaPreview(context) {
    // SPDX-License-Identifier: GPL-3.0-only
function browserDom({document: doc, url, anchor}) {
  const target = new URL(url), page = new URL(doc.URL);
  const one = (selector, root = doc) => root?.querySelector(selector);
  const text = el => el?.textContent?.replace(/\s+/g, ' ').trim();
  function address(raw) {
    if (!raw) return null;
    try { return new URL(raw, doc.baseURI || page.href); } catch { return null; }
  }
  function local(raw) {
    const u = address(raw);
    return u?.origin === target.origin && !u.username && !u.password ? u : null;
  }
  function cover(el) {
    const raw = el?.getAttribute('data-src') || el?.getAttribute('data-original') ||
      el?.getAttribute('src') || el?.getAttribute('content');
    const u = address(raw);
    return u && /^https?:$/.test(u.protocol) ? u.href : undefined;
  }
  function result(link, name, image, chapterName) {
    const u = local(link);
    if (!u || typeof name !== 'string' || !name.trim()) return null;
    return {link:u.href, name:name.trim(), imageUrl:cover(image), chapterName:chapterName || undefined};
  }
  // 卡片有时用不同链接包裹图和标题；必须由同一张卡的作品链接确认归属。
  function card(rootSelector, bookSelector, titleSelector, imageSelector = 'img') {
    const root = anchor?.closest(rootSelector);
    if (!root) return null;
    const book = root.matches(bookSelector) ? root : one(bookSelector, root);
    const link = local(book?.getAttribute('href'));
    if (!link || link.pathname !== target.pathname || link.search !== target.search) return null;
    const label = titleSelector ? one(titleSelector, root) : book;
    return result(link.href, label?.getAttribute('title') || text(label) || label?.getAttribute('alt'), one(imageSelector, root));
  }
  const href = el => local(el?.getAttribute('href'));
  // 没有 canonical 的站点以当前文档为准；外站 canonical 不可当作当前作品。
  const declared = one('link[rel="canonical"]')?.getAttribute('href');
  const canonical = declared ? local(declared) : page;
  // 路径型站点各自给出规范作品网址；章节页还须由阅读导航指回同一作品。
  function series(link, {title, image, cards, chapters, parent, chapterTitle}) {
    const work = local(link);
    if (!work) return null;
    const pathOf = u => u?.pathname.replace(/\/$/, '');
    if (anchor && pathOf(target) === pathOf(work)) {
      const hit = cards && card(...cards);
      return hit ? {...hit, link:work.href} : null;
    }
    if (pathOf(page) === pathOf(work) && pathOf(canonical) === pathOf(work)) {
      if (anchor && (!chapters || !anchor.closest(chapters))) return null;
      return result(work.href, text(one(title)), image && one(image),
        anchor && (anchor.getAttribute('title') || anchor.getAttribute('aria-label') || text(anchor)));
    }
    if (anchor || !parent || pathOf(canonical) !== pathOf(target)) return null;
    const owner = [...doc.querySelectorAll(parent)].find(a => pathOf(href(a)) === pathOf(work));
    return result(work.href, text(owner), null, chapterTitle && text(one(chapterTitle)));
  }
  return {doc, page, target, anchor, canonical, one, text, href, local, result, card, series};
}
    const p = browserDom(context);
    const work = u => u && /^\/[^/]+$/.test(u.pathname) && !/\.html$/i.test(u.pathname);
    // 站点卡片保留韩文版名的方括号，来源书架按请求时转义后的路径保存。
    const link = u => u.origin + u.pathname.replace(/[\[\]]/g, encodeURIComponent) + u.search;
    if (p.anchor && work(p.target)) {
      const hit = p.card('.section-item', '.section-item-title a');
      return hit ? {...hit, link:link(p.target)} : null;
    }
    if (!p.canonical || link(p.canonical).split('?')[0] !== link(p.page).split('?')[0] || !p.one('#tkc-box[data-wt]')) return null;
    if (work(p.page)) {
      if (p.anchor && (!p.anchor.closest('#fboardlist tr[data-ep]') || !/\.html$/i.test(p.target.pathname))) return null;
      return p.result(link(p.page), p.text(p.one('.bt_view1 .bt_title')), p.one('.bt_thumb img'), p.anchor?.getAttribute('aria-label'));
    }
    const owner = p.href(p.one('.toon-nav a.tkbn-list'));
    if (p.anchor || !work(owner) || !p.one('#tkc-box[data-ep]')) return null;
    return p.result(link(owner), p.text(p.one('.toon-title .ep-w')), null, p.text(p.one('.toon-title .ep-n')));
  }
  async listing(page, sort) {
    checkPage(page);
    const endpoint = ORIGIN + '/skin/board/bt_webtoon/day.rows.php?bo_table=wtoon&fil=' + encodeURIComponent(sort);
    const offset = (page - 1) * 30;
    let groups;
    // 网站按八个更新栏分别分页；xd 超出源站的批量偏移范围时，沿用其单栏分页。
    if (offset <= 5000) {
      const ranges = DAYS.map(day => day + ':' + offset + ':30').join(',');
      const doc = new Document(await this.read(endpoint + '&page=2&xd=' + ranges));
      const columns = doc.select('ul[data-xday]');
      check(columns.length === DAYS.length && DAYS.every(day => columns.some(c => c.attr('data-xday') === day)), '漫画分页缺少更新栏');
      groups = columns.map(column => {
        const list = cards(column);
        check(list.length || !column.innerHtml.trim(), '漫画更新栏解析失败');
        return list;
      });
    } else {
      groups = [];
      for (const day of DAYS) {
        const html = await this.read(endpoint + '&page=' + page + '&wt_day=' + day);
        const list = cards(new Document(html));
        check(list.length || !html.trim(), '漫画更新栏解析失败');
        groups.push(list);
      }
    }
    const unique = new Map(groups.flat().map(book => [book.link, book]));
    return {list:[...unique.values()], hasNextPage:groups.some(list => list.length === 30)};
  }
  getPopular(page) { return this.listing(page, '인기'); }
  getLatestUpdates(page) { return this.listing(page, '최신'); }

  async search(query, page) {
    checkPage(page);
    const term = query.trim();
    if (!term) return this.getLatestUpdates(page);
    if (page > 1) return {list:[], hasNextPage:false};
    const url = ORIGIN + '/bbs/search.php?sfl=wr_subject%7C%7Cwr_content&stx=' + encodeURIComponent(term);
    const doc = await this.html(url);
    // 搜索结果一次返回；站内通用的 wpage 页脚通向另一份列表。
    const containers = doc.select('#wt_list .list-container');
    check(text(doc.selectFirst('#wt_list #bo_list .tcnt')) === term + ' | 검색결과' &&
      containers.length === 1, '搜索结果页面不完整');
    const list = cards(containers[0]);
    check(list.length || !containers[0].innerHtml.trim(), '搜索结果卡片解析失败');
    return {list, hasNextPage:false};
  }

  async getDetail(value) {
    const url = funLink(value, BOOK), doc = await this.html(url);
    checkCanonical(doc, url);
    const info = doc.selectFirst('.bt_view1'), name = text(info.selectFirst('.bt_title'));
    const count = /총\s*([\d,]+)\s*화/.exec(text(doc.selectFirst('#bo_list_total')));
    const owner = doc.selectFirst('#tkc-box').attr('data-wt');
    check(name && count && /^\d+$/.test(owner), '作品标题、身份或章节总数缺失');
    const chapters = new Map();
    for (const row of doc.select('#fboardlist .web_list tr[data-ep]')) {
      const title = row.selectFirst('.content__title'), a = title.selectFirst('a.tk-eplnk');
      const link = funLink(a.attr('href') || title.attr('data-role'), CHAPTER), ep = row.attr('data-ep');
      const label = a.attr('aria-label') || text(title.selectFirst('.ep-row .ep-n'));
      check(label && /^\d+$/.test(ep) && link === funLink(title.attr('data-role'), CHAPTER), '章节名称或目录链接不一致');
      // 两种页面均提供作品和章节数字 ID；片段仅用于核对，不随请求发给网站。
      chapters.set(link, {name:label, url:link + '#funbe=' + owner + '.' + ep,
        dateUpload:uploadDate(text(row.selectFirst('.episode__index .ep-dt')))});
    }
    check(chapters.size === Number(count[1].replace(/,/g, '')), '章节目录与源站总数不一致');
    const cover = info.selectFirst('.bt_thumb img').attr('src');
    const labels = info.select('.bt_label').map(text);
    return {name, link:url, imageUrl:cover ? httpUrl(cover, url) : '', description:text(info.selectFirst('.bt_over')),
      author:/작가\s*(.*?)\s*\|/.exec(labels.join(' '))?.[1] || '',
      genre:(labels.find(label => label.startsWith('장르')) || '').replace(/^장르\s*/, '').split('/').filter(Boolean),
      chapters:[...chapters.values()]};
  }

  async getPageList(value) {
    const url = funLink(value, CHAPTER), doc = await this.html(url);
    checkCanonical(doc, url);
    const binding = value.split('#funbe=')[1], identity = doc.selectFirst('#tkc-box');
    if (binding) check(binding === identity.attr('data-wt') + '.' + identity.attr('data-ep'), '章节不属于所选作品');
    let frames = doc.select('#toon_img img');
    if (!frames.length) {
      const script = doc.select('script').map(s => s.text).find(s => /\bvar\s+toon_img\s*=/.test(s));
      const match = /\bvar\s+toon_img\s*=\s*['"]([A-Za-z0-9+/=]+)['"]/.exec(script || '');
      check(match, '阅读页缺少正文图片数据');
      frames = new Document(decodeFrames(match[1])).select('img');
    }
    check(frames.length, '阅读页没有正文图片');
    return frames.map(img => ({url:httpUrl(img.attr('data-src') || img.attr('src'), url), headers:{Referer:url}}));
  }
}

return Funbe;
})();
