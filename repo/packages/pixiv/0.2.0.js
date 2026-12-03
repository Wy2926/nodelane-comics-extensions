// SPDX-License-Identifier: GPL-3.0-only
// NodeLane pixiv; corresponding source: sources/pixiv/0.2.0/
const DefaultExtension = (() => {
// SPDX-License-Identifier: GPL-3.0-only
const origin = 'https://www.pixiv.net';
function check(ok, message) { if (!ok) throw Error('Pixiv：' + message); }
function id(value) {
  check((typeof value === 'string' || Number.isSafeInteger(value)) && /^[1-9]\d*$/.test(value), '作品或系列 ID 无效');
  return String(value);
}
function title(value) {
  check(typeof value === 'string' && value.trim(), '标题缺失');
  return value.trim();
}
function image(value) {
  check(typeof value === 'string' && /^https?:\/\/[^/?#@\s\\]+(?:[/?#][^\s\\]*)?$/i.test(value), '图片地址无效');
  return value;
}
const artwork = work => origin + '/artworks/' + id(work);
const series = (user, sid) => origin + '/user/' + id(user) + '/series/' + id(sid);
function chapter(row, binding = '') {
  const ms = Date.parse(row.createDate);
  return {name:title(row.title), url:artwork(row.id) + binding, dateUpload:ms > 0 ? String(ms) : ''};
}
function caption(html) {
  return html ? new Document('<body>' + html.replace(/<br\s*\/?>/gi, '\n') + '</body>').selectFirst('body').text.trim() : '';
}

class Pixiv extends MProvider {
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
    const p = browserDom(context), path = p.target.pathname.replace(/^\/en\//, '/');
    const seriesPath = /^\/(?:en\/)?user\/([1-9]\d*)\/series\/([1-9]\d*)\/?$/;
    const group = seriesPath.exec(path);
    if (group) {
      const link = '/user/' + group[1] + '/series/' + group[2];
      if (p.anchor) return p.result(link, p.text(p.one('h2,h3', p.anchor)), p.one('img', p.anchor));
      const raw = p.one('#__NEXT_DATA__')?.textContent;
      const next = raw && JSON.parse(raw);
      if (String(next?.query?.user_id) !== group[1] || String(next?.query?.series_id) !== group[2]) return null;
      // 系列页的书名是可见文本，不是 h1；用同页元数据核对，排除简介、作者和推荐标题。
      const meta = next.props?.pageProps?.meta?.title || '';
      for (const el of p.doc.querySelectorAll('main h1, main section div:first-child:not(:has(*))')) {
        const name = p.text(el);
        if (name && meta.includes(name) && p.one('a[href*="/artworks/"]', el.parentElement)) return p.result(link, name);
      }
      return null;
    }
    const work = /^\/artworks\/([1-9]\d*)\/?$/.exec(path);
    if (!work) return null;
    const raw = p.one('meta#meta-preload-data')?.content;
    const row = raw && JSON.parse(raw).illust?.[work[1]];
    if (row) {
      if (String(row.id) !== work[1] || ![0,1].includes(row.illustType) || row.isMasked ||
          row.locationMask || row.isLoginOnly && !row.urls?.original) return null;
      const nav = row.seriesNavData;
      return nav ? p.result('/user/' + row.userId + '/series/' + nav.seriesId, nav.title, null, row.title) :
        p.result('/artworks/' + work[1], row.title);
    }
    // 新版投稿页在渲染后才出现图注。系列导航的“书名 #序号”与旁边的通用链接指向同一地址。
    if (p.anchor || p.canonical?.pathname.replace(/^\/en\//, '/') !== path ||
        !p.one('main figure img') || p.one('main figure canvas, main figure video')) return null;
    const name = p.text(p.one('main figcaption h1'));
    if (!name) return null;
    const links = [...p.doc.querySelectorAll('main figcaption a[href*="/series/"]')];
    for (const a of links) {
      const owner = seriesPath.exec(p.href(a)?.pathname);
      const label = /^(.+?)\s+#\d+$/.exec(p.text(a));
      if (owner && label) return p.result('/user/' + owner[1] + '/series/' + owner[2], label[1], null, name);
    }
    return links.length ? null : p.result('/artworks/' + work[1], name);
  }
  async resolveBrowserManga(url) {
    const m = /^https:\/\/www\.pixiv\.net\/(?:en\/)?(?:artworks\/([1-9]\d*)|user\/([1-9]\d*)\/series\/([1-9]\d*))\/?(?:[?#].*)?$/.exec(url);
    if (!m) return null;
    const [,workId,owner,sid] = m;
    if (workId) {
      const row = await this.work(workId);
      if (!row.seriesNavData) return {link:artwork(row.id), name:title(row.title), imageUrl:row.urls?.small, author:row.userName};
      return {link:series(row.userId, row.seriesNavData.seriesId), name:title(row.seriesNavData.title), chapterName:row.title};
    }
    // 只需系列首页的作品资料，不为一张长按卡片翻完整个目录。
    const body = await this.read('/ajax/series/' + sid + '?p=1'), info = body.illustSeries?.find(s => s.id === sid);
    check(info?.userId === owner && String(body.page?.seriesId) === sid, '系列摘要归属不符');
    return {link:series(owner, sid), name:title(info.title), imageUrl:info.url || undefined};
  }
  constructor() { super(); this.client = new Client({timeout:25}); }
  get supportsLatest() { return true; }
  getHeaders() { return {Referer:origin + '/'}; }

  async read(path) {
    const {statusCode, headers, body} = await this.client.get(origin + path, {...this.getHeaders(), Accept:'application/json'});
    check(statusCode !== 429, '请求过于频繁，请稍后重试');
    const challenge = Object.entries(headers || {}).some(([k,v]) => k.toLowerCase() === 'cf-mitigated' && v === 'challenge') ||
      (/^\s*</.test(body) && /challenge-form|Just a moment|captcha/i.test(body));
    check(!challenge, '请在源站完成验证后重试');
    check(statusCode !== 401, '请在 App 浏览器登录 Pixiv，然后返回来源重试');
    check(statusCode !== 403, '源站拒绝访问，请在 Pixiv 核对可见性');
    check(statusCode === 200, '请求失败（HTTP ' + statusCode + '）');
    let json;
    try { json = JSON.parse(body); } catch { throw Error('Pixiv：接口未返回有效 JSON'); }
    check(json?.error !== true, '源站未提供此内容，请在 Pixiv 核对可见性');
    check(json?.error === false && json.body != null, '接口数据不完整');
    return json.body;
  }

  async listing(page, path) {
    check(Number.isSafeInteger(page) && page >= 1, '页码无效');
    const data = await this.read(path + '&p=' + page);
    const rows = data?.illusts;
    check(Array.isArray(rows), '作品列表缺失');
    check(Number.isSafeInteger(data.lastPage) && data.lastPage >= page, '分页信息无效');
    const hasNextPage = page < data.lastPage;
    check(rows.length || (!hasNextPage && !(data.total > 0 && page === 1)), '作品列表不完整');
    return {list:this.entries(rows),hasNextPage};
  }
  entries(rows) {
    const list = [], seen = new Set();
    for (const row of rows) {
      if (row?.is_ad_container === 1 || row?.is_masked || row?.location_mask || row?.visible === false ||
          ((row?.is_private || row?.is_mypixiv) && row?.visible !== true)) continue;
      const type = String(row?.type);
      if (type === '2') continue; // Ugoira is an animation, not a still page.
      check(type === '0' || type === '1', '未知投稿类型');
      const group = row.series;
      let link, name;
      if (group) {
        const owner = id(group.user_id);
        check(owner === id(row.user_id), '系列作者不一致');
        link = series(owner, group.id);
        name = title(group.title);
      } else {
        link = artwork(row.id);
        name = title(row.title);
      }
      if (!seen.has(link)) { seen.add(link); list.push({link, name, imageUrl:row.url ? image(row.url) : ''}); }
    }
    return list;
  }
  async getPopular(page) {
    check(Number.isSafeInteger(page) && page >= 1, '页码无效');
    const {ranking} = await this.read('/touch/ajax/ranking/illust?mode=daily&type=manga&page=' + page);
    check(Array.isArray(ranking), '漫画榜单缺失');
    if (!ranking.length) return {list:[],hasNextPage:false};
    const ids = ranking.map(r => id(r.illustId));
    const {illust_details:rows} = await this.read('/touch/ajax/illust/details/many?' + ids.map(i=>'illust_ids%5B%5D='+i).join('&'));
    check(Array.isArray(rows), '榜单作品资料缺失');
    const byId = new Map(rows.map(r=>[id(r.id),r]));
    check(ids.every(i=>byId.has(i)), '榜单作品资料不完整');
    return {list:this.entries(ids.map(i=>byId.get(i))),hasNextPage:true};
  }
  getLatestUpdates(page) { return this.listing(page, '/touch/ajax/latest?type=manga'); }
  search(query, page) {
    const word = query.trim();
    if (/^https:\/\/www\.pixiv\.net\/(?:en\/)?(?:artworks\/[1-9]\d*|user\/[1-9]\d*\/series\/[1-9]\d*)\/?(?:\?[^#]*)?$/.test(word)) {
      if (page !== 1) return {list:[],hasNextPage:false};
      return this.getDetail(word).then(({link,name,imageUrl}) => ({list:[{link,name,imageUrl}],hasNextPage:false}));
    }
    return word ? this.listing(page, '/touch/ajax/search/illusts?s_mode=s_tag&mode=safe&order=date_d&word=' + encodeURIComponent(word)) : this.getPopular(page);
  }

  async work(workId) {
    const row = await this.read('/ajax/illust/' + workId);
    check(row?.id === workId, '返回的投稿与请求不一致');
    check(!row.isMasked && !row.locationMask, '投稿受限，请在 Pixiv 核对可见性');
    // A login-only work can still be readable for this viewer. Only use originals supplied by Pixiv.
    check(!row.isLoginOnly || row.urls?.original, '投稿受限，请在 App 浏览器登录 Pixiv 后重试');
    check(row.illustType !== 2, '暂不支持动图（Ugoira）');
    check(row.illustType === 0 || row.illustType === 1, '未知投稿类型');
    return row;
  }
  async getDetail(url) {
    const group = /^https:\/\/www\.pixiv\.net\/(?:en\/)?user\/([1-9]\d*)\/series\/([1-9]\d*)\/?(?:\?[^#]*)?$/.exec(url);
    if (group) return this.seriesDetail(group[1], group[2]);
    const match = /^https:\/\/www\.pixiv\.net\/(?:en\/)?artworks\/([1-9]\d*)\/?(?:\?[^#]*)?$/.exec(url);
    check(match, '不是 Pixiv 投稿或漫画系列地址');
    const row = await this.work(match[1]);
    return {name:title(row.title), link:artwork(row.id), author:row.userName, description:caption(row.description),
      imageUrl:row.urls?.small ? image(row.urls.small) : '', genre:row.tags?.tags?.map(t => t.tag) || [], chapters:[chapter(row)]};
  }
  async seriesDetail(owner, sid) {
    const chapters = [], seen = new Set();
    let total, detail;
    for (let page = 1; ; page++) {
      const body = await this.read('/ajax/series/' + sid + '?p=' + page);
      const info = body.illustSeries?.find(s => s.id === sid), part = body.page;
      check(info?.userId === owner && String(part?.seriesId) === sid, '返回的系列或作者与请求不一致');
      check(Number.isSafeInteger(part.total) && part.total >= 0 && (total === undefined || part.total === total) &&
        Array.isArray(part.series) && Array.isArray(body.thumbnails?.illust), '系列目录不完整或已变化');
      total = part.total;
      check(part.series.length <= total - chapters.length && (part.series.length || chapters.length === total), '系列目录提前结束或超出总数');
      if (!detail) detail = {link:series(owner, sid), name:title(info.title), author:body.users?.find(u => u.userId === owner)?.name,
        description:caption(info.description), imageUrl:info.url ? image(info.url) : '', chapters};
      const summaries = new Map(body.thumbnails.illust.map(row => [row.id, row]));
      for (const pos of part.series) {
        const key = id(pos.workId);
        check(!seen.has(key), '系列分页重复，请刷新目录');
        seen.add(key);
        // Some series omit an artwork from thumbnails; the ordered membership list is authoritative.
        const row = summaries.get(key) || await this.read('/ajax/illust/' + key);
        check(row.id === key && row.userId === owner && (row.seriesId == null || String(row.seriesId) === sid), '系列章节归属不一致');
        chapters.push(chapter(row, '#series=' + sid + '&user=' + owner));
      }
      if (chapters.length === total) return detail;
    }
  }
  async getPageList(url) {
    const match = /^https:\/\/www\.pixiv\.net\/(?:en\/)?artworks\/([1-9]\d*)\/?(?:\?[^#]*)?(?:#series=([1-9]\d*)&user=([1-9]\d*))?$/.exec(url);
    check(match, '不是 Pixiv 投稿地址');
    const [, key, sid, owner] = match, row = await this.work(key);
    check(!sid || (String(row.seriesNavData?.seriesId) === sid && row.userId === owner), '投稿已不属于当前系列');
    const pages = await this.read('/ajax/illust/' + key + '/pages');
    check(Array.isArray(pages) && pages.length > 0 && pages.length === row.pageCount, '投稿页数不完整');
    return pages.map(p => ({url:image(p?.urls?.original), headers:this.getHeaders()}));
  }
}

return Pixiv;
})();
