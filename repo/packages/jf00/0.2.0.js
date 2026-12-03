// SPDX-License-Identifier: GPL-3.0-only
// NodeLane jf00; corresponding source: sources/jf00/0.2.0/
const DefaultExtension = (() => {
// SPDX-License-Identifier: GPL-3.0-only
// Port of node-comics' jf00 search, catalog and public reader protocol.
const ORIGIN = 'https://www.00jf.com';
function check(ok, why) { if (!ok) throw Error('[漫画猫] ' + why); }
function label(el) { return (el.text || '').trim(); }
function locationOf(value, reader = false) {
  const m = /^(?:(?:https:\/\/)?www\.00jf\.com)?(\/(comic|chapter)_([1-9]\d*)(?:_([1-9]\d*))?\.html(?:\?[^#\s]*)?)(?:#.*)?$/.exec(value);
  check(m && (m[2] === 'chapter') === reader && !!m[4] === reader, '作品或章节地址无效');
  return {url:ORIGIN + m[1], work:m[3], chapter:m[4]};
}
function picture(value, page) {
  check(typeof value === 'string' && value.trim(), '图片地址缺失');
  let url = value.trim().replace(/ /g,'%20');
  if (url.startsWith('//')) url = 'https:' + url;
  else if (url.startsWith('/')) url = ORIGIN + url;
  else if (!/^[a-z][a-z\d+.-]*:/i.test(url)) url = page.split('?')[0].replace(/[^/]*$/, '') + url;
  check(/^https?:\/\/[^/?#@\s\\]+(?:[/?#][^\s\\]*)?$/i.test(url), '图片地址无效');
  return url;
}
function catalogCards(section, url) {
  check(section.select('.comic-list').length === 1, '作品列表缺失');
  return section.select('.comic-list > .comic-item').map(card => {
    const a = card.selectFirst('h3 a'), link = locationOf(a.attr('href')).url;
    const name = a.attr('title') || label(a), cover = card.selectFirst('a.comic-cover');
    check(name && locationOf(cover.attr('href')).url === link, '作品标题或封面归属有误');
    const img = cover.selectFirst('img').attr('src');
    return {name, link, imageUrl:img ? picture(img,url) : ''};
  });
}
function pageNumber(href, keyword) {
  const m = /^(?:https:\/\/www\.00jf\.com)?\/search\/([^/?#]+)(?:\/([1-9]\d*))?\/?$/.exec(href);
  check(m && (m[1] === keyword || decodeURIComponent(m[1]) === keyword), '分页链接与搜索词不符');
  return m[2] ? Number(m[2]) : 1;
}
class SourceExtension extends MProvider {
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
    const m = /^\/(comic|chapter)_([1-9]\d*)(?:_([1-9]\d*))?\.html$/.exec(p.target.pathname);
    if (!m || (m[1] === 'chapter') !== Boolean(m[3])) return null;
    if (p.anchor && !m[3]) return p.card('.comic-item', 'h3 a');
    const link = '/comic_' + m[2] + '.html';
    if (p.page.pathname === link && p.canonical?.pathname === link) {
      if (p.anchor && !p.anchor.closest('#chapter-list .chapter-item')) return null;
      return p.result(link + p.page.search, p.text(p.one('.comic-meta-info h1')), p.one('.comic-cover-large img'), p.text(p.anchor));
    }
    if (p.anchor || !m[3]) return null;
    // 该站结构化导航有无协议的 www 地址；章节和父作品均须与路径中的编号互证。
    const crumbUrl = raw => p.local(raw?.replace(/^www\.00jf\.com\//, 'https://www.00jf.com/'));
    for (const el of p.doc.querySelectorAll('script[type="application/ld+json"]')) {
      const data = JSON.parse(el.textContent);
      if (data['@type'] !== 'BreadcrumbList') continue;
      const parent = data.itemListElement.find(e => e.position === 2), current = data.itemListElement.find(e => e.position === 3);
      if (crumbUrl(parent?.item)?.pathname === link && crumbUrl(current?.item)?.pathname === p.target.pathname)
        return p.result(link, parent.name, null, current.name);
    }
    return null;
  }
  constructor() { super(); this.client = new Client({timeout:25, connectTimeout:10}); }
  get supportsLatest() { return true; }
  getHeaders() { return {Referer: ORIGIN + '/'}; }
  getSourcePreferences() { return []; }
  getFilterList() { return []; }
  async document(url) {
    const {statusCode, headers, body} = await this.client.get(url, this.getHeaders());
    check(!Object.entries(headers || {}).some(([k,v]) => k.toLowerCase() === 'cf-mitigated' && v === 'challenge') &&
      !/<title>\s*Just a moment|id=["']challenge-form["']/i.test(body), '请在来源页完成验证');
    check(statusCode !== 429, '源站限流，请稍后重试');
    check(statusCode !== 401 && statusCode !== 403, '源站拒绝访问');
    check(statusCode === 200, 'HTTP ' + statusCode);
    check(typeof body === 'string' && /<\/html\s*>/i.test(body), '网页响应不完整');
    return new Document(body);
  }
  async shelf(page, latest) {
    check(Number.isSafeInteger(page) && page > 0, '页码无效');
    if (page > 1) return {list:[],hasNextPage:false};
    const url = ORIGIN + (latest ? '/custom/new' : '/custom/recom');
    const section = (await this.document(url)).selectFirst('.comic-section');
    check(label(section.selectFirst('h2')) === (latest ? '最新漫画' : '热门推荐'), '榜单与请求不符');
    const list = catalogCards(section,url);
    check(list.length, '榜单缺少作品');
    return {list,hasNextPage:false};
  }
  getPopular(page) { return this.shelf(page, false); }
  getLatestUpdates(page) { return this.shelf(page, true); }
  async search(query, page) {
    check(typeof query === 'string' && Number.isSafeInteger(page) && page > 0, '搜索条件无效');
    const keyword = query.trim();
    if (!keyword) return this.getPopular(page);
    const q = encodeURIComponent(keyword), url = ORIGIN + (page === 1 ? '/search?key=' + q : '/search/' + q + '/' + page);
    const section = (await this.document(url)).selectFirst('.comic-section');
    const echo = /^“([\s\S]*)”搜索结果$/.exec(label(section.selectFirst('h2')))?.[1];
    // The source echoes a literal '+' as a space, including in its paging links.
    check(echo === keyword || echo === keyword.replace(/\+/g,' '), '搜索词与结果不符');
    const count = /^共(\d+)部漫画$/.exec(label(section.selectFirst('.page-info')));
    check(count, '搜索结果数缺失');
    const total = Number(count[1]), list = catalogCards(section,url);
    const nav = section.selectFirst('.pagination'), current = pageNumber(nav.selectFirst('a.on').attr('href'),echo);
    const next = pageNumber(nav.selectFirst('a.next').attr('href'),echo);
    // Search serves 30 works per page; even on the last page the site renders a Next link to itself.
    const remaining = total - (page - 1) * 30, hasNextPage = remaining > 30;
    check(current === page && remaining >= 0 && list.length === Math.min(30,remaining) &&
      next === (hasNextPage ? page + 1 : page), '搜索分页或总数不一致');
    return {list,hasNextPage};
  }
  async getDetail(url) {
    const loc = locationOf(url), doc = await this.document(loc.url);
    check(locationOf(doc.selectFirst('link[rel=canonical]').attr('href')).work === loc.work, '作品归属不符');
    const info = doc.selectFirst('.comic-meta-info'), name = label(info.selectFirst('h1'));
    const directory = doc.selectFirst('#chapter-list'), rows = directory.select('.chapter-item');
    check(name && rows.length && rows.length === directory.select('a').length, '目录缺失或不完整');
    const seen = new Set(), chapters = [];
    for (const row of rows) {
      const a = row.selectFirst('a'), ch = locationOf(a.attr('href'),true), title = label(a);
      check(ch.work === loc.work && title, '目录章节归属或名称不符');
      if (!seen.has(ch.url)) { seen.add(ch.url); chapters.push({name:title,url:ch.url,dateUpload:''}); }
    }
    const cover = doc.selectFirst('.comic-cover-large img').attr('src');
    const tags = info.select('.comic-tags .tag').flatMap(el=>label(el).split(/\s+/)).filter(Boolean);
    const states = {'连载':0,'已完结':1,'完结':1}, state = tags.find(t => Object.hasOwn(states,t));
    return {name,link:loc.url,chapters:chapters.reverse(),imageUrl:cover ? picture(cover,loc.url) : '',
      author:(info.select('.comic-stats span').map(label).find(s=>/^作者[:：]/.test(s)) || '').replace(/^作者[:：]\s*/,''),
      description:label(doc.selectFirst('.comic-description p')),genre:tags.filter(t=>t!==state),status:states[state] ?? 5};
  }
  async getPageList(url) {
    const loc = locationOf(url,true), doc = await this.document(loc.url);
    const canonical = locationOf(doc.selectFirst('link[rel=canonical]').attr('href'),true);
    check(canonical.work === loc.work && canonical.chapter === loc.chapter, '章节归属不符');
    const flags = doc.select('script:not([src])').flatMap(s=>Array.from(s.text.matchAll(/\breadPic\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/g)));
    check(flags.length === 1 && flags[0][1] === loc.work && flags[0][2] === loc.chapter, '章节访问声明不符');
    check(flags[0][3] === '0' && flags[0][4] === '0', '本章需要源站登录或付费');
    let crumbs;
    try { crumbs = doc.select('script[type="application/ld+json"]').map(e=>JSON.parse(e.text)).find(v=>v?.['@type'] === 'BreadcrumbList'); }
    catch { throw Error('[漫画猫] 阅读导航数据无效'); }
    const owner = crumbs?.itemListElement?.find(x=>x.position === 2), current = crumbs?.itemListElement?.find(x=>x.position === 3);
    const bound = locationOf(current?.item,true);
    check(owner?.name && current.name && locationOf(owner.item).work === loc.work && bound.work === loc.work && bound.chapter === loc.chapter, '阅读导航归属不符');
    const images = doc.select('.comic-content img');
    check(images.length, '正文图片缺失');
    return images.map((img,i) => {
      check(img.attr('alt') === owner.name + ' - ' + current.name + ' - 第' + (i+1) + '张图', '正文图片页序不符');
      return {url:picture(img.attr('src'),loc.url),headers:this.getHeaders()};
    });
  }
}

return SourceExtension;
})();
