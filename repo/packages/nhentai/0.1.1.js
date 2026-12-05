// SPDX-License-Identifier: GPL-3.0-only
// NodeLane nhentai; corresponding source: sources/nhentai/0.1.1/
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
const ORIGIN = 'https://nhentai.net';
const GALLERY = /^(?:https:\/\/nhentai\.net)?\/g\/([1-9]\d*)(?:\/[1-9]\d*)?\/?(?:[?#].*)?$/;

function book(row, thumbBase) {
  check(Number.isSafeInteger(row?.id) && row.id > 0, '图集编号无效');
  // 列表返回扁平标题和缩略图路径；详情（含编号搜索）返回多语标题及封面对象。
  const name = [row.english_title, row.title?.english, row.japanese_title, row.title?.japanese, row.title?.pretty]
    .find(value => typeof value === 'string' && value.trim());
  check(name, '图集标题缺失');
  return {name:name.trim(), link:ORIGIN + '/g/' + row.id + '/', imageUrl:httpUrl(row.cover?.path ?? row.thumbnail, thumbBase)};
}

class NHentai extends HttpSource {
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
    const route = /^\/g\/([1-9]\d*)(?:\/([1-9]\d*))?\/?$/;
    const target = route.exec(p.target.pathname);
    if (!target || p.target.origin !== 'https://nhentai.net') return null;
    const link = '/g/' + target[1] + '/';

    // 搜索和推荐卡都把标题、封面放在同一个链接里，不能取所在页面的作品。
    if (!target[2] && p.anchor?.matches('.gallery a.cover')) {
      return p.result(link, p.text(p.one('.caption', p.anchor)), p.one('img', p.anchor));
    }
    const page = route.exec(p.page.pathname);
    if (page?.[1] !== target[1]) return null;
    if (!page[2]) {
      if (p.text(p.one('#info #gallery_id'))?.replace(/^#\s*/, '') !== target[1]) return null;
      const name = p.text(p.one('#info h1.title, #info h2.title')) || p.one('meta[property="og:title"]')?.content;
      return p.result(link, name, p.one('#cover img') || p.one('meta[property="og:image"]'));
    }

    // 阅读页从返回链接核对图集，从标题核对当前页码；页码不构成新章节。
    const back = p.href(p.one('.reader-bar a.go-back'));
    const heading = /^(.+) - Page (\d+) » nhentai$/.exec(p.text(p.one('title')));
    return back?.pathname.replace(/\/?$/, '/') === link && heading?.[2] === page[2]
      ? p.result(link, heading[1]) : null;
  }

  async resolveBrowserManga(url) {
    if (!GALLERY.test(url)) return null;
    const row = await this.gallery(url);
    return book(row, await this.cdnBase('thumb_servers'));
  }

  getHeaders() {
    return {Referer:ORIGIN + '/', 'User-Agent':'NodeLane-nhentai/0.1.1 (+https://github.com/Wy2926/nodelane-comics-extensions)'};
  }

  async cdnBase(field) {
    // v2 只给出相对图片路径，封面与原图各用站点当前公布的一组服务器。
    const config = await this.json(this.source.apiUrl + '/cdn');
    const servers = config?.[field];
    const base = Array.isArray(servers) && servers.find(url => typeof url === 'string' && /^https?:\/\//i.test(url));
    check(base, '源站未提供图片服务器');
    return httpUrl(base).replace(/\/?$/, '/');
  }

  async results(rows, hasNextPage) {
    check(Array.isArray(rows), '源站图集列表缺失');
    const visible = rows.filter(row => row?.blacklisted !== true);
    if (!visible.length) return {list:[], hasNextPage};
    const base = await this.cdnBase('thumb_servers');
    return {list:visible.map(row => book(row, base)), hasNextPage};
  }

  async getPopular(page) {
    checkPage(page);
    // 今日热门是一次返回的完整榜单，没有下一页。
    const rows = page === 1 ? await this.json(this.source.apiUrl + '/galleries/popular') : [];
    return this.results(rows, false);
  }

  async listPage(page, query = '') {
    checkPage(page);
    const path = query ? '/search?query=' + encodeURIComponent(query) + '&' : '/galleries?';
    const data = await this.json(this.source.apiUrl + path + 'page=' + page);
    check(Array.isArray(data?.result) && Number.isSafeInteger(data.num_pages) && data.num_pages >= 0, '图集列表或分页信息缺失');
    // 无匹配时 v2 返回零页；仍在有效范围内的空页不能伪装成搜索结束。
    check(data.result.length ? page <= data.num_pages : page > data.num_pages && !(page === 1 && data.total > 0),
      '图集列表与分页信息不符');
    return this.results(data.result, page < data.num_pages);
  }

  getLatestUpdates(page) { return this.listPage(page); }

  async search(query, page) {
    const term = query.trim();
    const id = /^[1-9]\d*$/.test(term) ? term : GALLERY.exec(term)?.[1];
    if (!id) return this.listPage(page, term);
    checkPage(page);
    return this.results(page === 1 ? [await this.gallery('/g/' + id + '/')] : [], false);
  }

  async gallery(value) {
    const match = GALLERY.exec(value);
    check(match, '不是 nhentai.net 的图集地址');
    const row = await this.json(this.source.apiUrl + '/galleries/' + match[1]);
    check(Number.isSafeInteger(row?.id) && String(row.id) === match[1], '返回的图集与请求不符');
    return row;
  }

  async getDetail(value) {
    const row = await this.gallery(value);
    check(Array.isArray(row.tags), '图集标签资料缺失');
    const detail = book(row, await this.cdnBase('thumb_servers'));
    // 一部图集是一章。使用站点阅读首页作章节身份，上传时间由 Unix 秒转成毫秒。
    const ms = row.upload_date * 1000;
    const chapter = {name:detail.name, url:detail.link + '1/', scanlator:row.scanlator};
    if (Number.isSafeInteger(row.upload_date) && ms > 0 && ms <= 8640000000000000) chapter.dateUpload = String(ms);
    return {...detail, author:row.tags.filter(tag => tag.type === 'artist').map(tag => tag.name).join(', '),
      genre:row.tags.filter(tag => tag.type === 'tag' || tag.type === 'category').map(tag => tag.name),
      chapters:[chapter]};
  }

  async getPageList(value) {
    const row = await this.gallery(value);
    check(Array.isArray(row.pages) && row.pages.length > 0 && row.pages.length === row.num_pages, '图集正文页数不完整');
    // number 才是页位；同一原图可以出现多次，重号或缺号则不能交付整章。
    const pages = row.pages.sort((a, b) => a.number - b.number);
    check(pages.every((p, i) => p?.number === i + 1), '图集正文页码缺失或重复');
    const base = await this.cdnBase('image_servers');
    const headers = {Referer:ORIGIN + '/g/' + row.id + '/'};
    return pages.map(p => ({url:httpUrl(p.path, base), headers}));
  }
}

return NHentai;
})();
