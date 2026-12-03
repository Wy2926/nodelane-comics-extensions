// SPDX-License-Identifier: GPL-3.0-only
const ORIGIN = 'https://www.webtoons.com';
const MOBILE = 'https://m.webtoons.com';
const rankings = ['trending', 'popular', 'originals', 'canvas'];
const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const searchTypes = ['', 'originals', 'canvas'];

function parameter(url, key) {
  const query = url.indexOf('?');
  if (query < 0) return undefined;
  const prefix = key + '=';
  const matches = url.slice(query + 1).split('&').filter(pair => pair.startsWith(prefix));
  check(matches.length <= 1, '链接参数重复：' + key);
  if (matches.length) return decodeURIComponent(matches[0].slice(prefix.length).replace(/\+/g, ' '));
}

function locationOf(value, language, reader) {
  // 手机端和桌面端共享身份；CANVAS 和 Originals 的 title_no 属于不同目录。
  const url = httpUrl(value).split('#')[0].replace(/^https:\/\/m\.webtoons\.com\//, ORIGIN + '/');
  const path = url.split('?')[0];
  const match = /^https:\/\/www\.webtoons\.com\/([^/]+)\/([^/]+)\/[^/]+\/(list|[^/]+\/viewer)\/?$/.exec(path);
  const title = parameter(url, 'title_no'), episode = parameter(url, 'episode_no');
  check(match && match[1] === language && /^[1-9]\d*$/.test(title) &&
    (reader ? match[3] !== 'list' && /^[1-9]\d*$/.test(episode) : match[3] === 'list' && episode === undefined),
    'WEBTOON 网址与来源语言、作品或章节类型不符');
  return {url:reader ? url : path + '?title_no=' + title, title, episode, canvas:match[2] === 'canvas'};
}

function cards(doc, language) {
  const list = new Map();
  for (const card of doc.select('.webtoon_list li a, .challenge_lst li a')) {
    const work = locationOf(card.attr('href'), language, false);
    const name = text(card.selectFirst('.title, .subj'));
    const cover = card.selectFirst('img').attr('src');
    const id = card.attr('data-title-no');
    check(name && (!id || id === work.title), 'WEBTOON 作品卡片缺少书名或归属不符');
    if (!list.has(work.url)) list.set(work.url, {name, link:work.url, imageUrl:cover ? httpUrl(cover, work.url) : ''});
  }
  return [...list.values()];
}

function hasNext(doc, page) {
  const current = text(doc.selectFirst('a.pagination[aria-current="true"], .paginate .pg_page[aria-current="true"]'));
  check(current ? Number(current) === page : page === 1, 'WEBTOON 返回的搜索页码不符');
  // 每组末页用独立的“下一页”按钮；不能只检查当前页的相邻页码。
  return doc.select('a.pagination[href], button.next[data-url-to], .paginate a[href]').some(item =>
    parameter(item.attr('data-url-to') || item.attr('href'), 'page') === String(page + 1));
}

function assertDocument(doc, expected, language, reader) {
  const canonical = doc.selectFirst('meta[property="og:url"]').attr('content') ||
    doc.selectFirst('link[rel="canonical"]').attr('href');
  check(canonical, '网页未返回作品或章节，请在来源网站核对访问权限');
  const actual = locationOf(canonical, language, reader);
  check(actual.canvas === expected.canvas && actual.title === expected.title && actual.episode === expected.episode,
    'WEBTOON 返回的作品或章节归属不符');
}

class Webtoons extends HttpSource {
  get language() { return this.source.lang.toLowerCase(); }
  getHeaders() {
    // 移动 UA 会让 www 跳转到另一套阅读器，其 DOM 不含完整的桌面图片列表。
    return {Referer:ORIGIN + '/', 'User-Agent':'Mozilla/5.0 (X11; Linux x86_64; rv:146.0) Gecko/20100101 Firefox/146.0'};
  }
  getSourcePreferences() { return []; }
  getFilterList() {
    return [{type:'section', name:'类型', type_name:'SelectFilter', state:0,
      values:['全部', 'Originals', 'CANVAS'].map((name, index) => ({name, value:searchTypes[index], type_name:'SelectOption'}))}];
  }

  async shelf(path, next) {
    const url = ORIGIN + '/' + this.language + '/' + path;
    const doc = await this.html(url);
    const canonical = doc.selectFirst('link[rel="canonical"]').attr('href');
    check(canonical && httpUrl(canonical).split('?')[0] === url.split('?')[0], 'WEBTOON 榜单与请求不符');
    const list = cards(doc, this.language);
    check(list.length, 'WEBTOON 榜单缺失');
    return {list, hasNextPage:next};
  }
  async getPopular(page) {
    checkPage(page);
    // 与网站的四个榜单标签一一对应，没有第五页。
    if (page > rankings.length) return {list:[], hasNextPage:false};
    return this.shelf('ranking/' + rankings[page - 1], page < rankings.length);
  }
  async getLatestUpdates(page) {
    checkPage(page);
    if (page > 1) return {list:[], hasNextPage:false};
    return this.shelf('originals/' + weekdays[new Date().getDay()] + '?sortOrder=UPDATE', false);
  }

  async search(query, page, filters = []) {
    checkPage(page);
    const type = searchTypes[filters.find(f => f.type === 'section')?.state ?? 0];
    check(type !== undefined, '请重置 WEBTOON 搜索类型');
    const term = query.trim(), base = ORIGIN + '/' + this.language;
    if (!term) {
      if (!type) return this.getPopular(page);
      if (type === 'originals') return page === 1 ? this.shelf('ranking/originals', false) : {list:[], hasNextPage:false};
      const doc = await this.html(base + '/canvas/list?genreTab=ALL&page=' + page);
      const list = cards(doc, this.language);
      check(list.length, 'WEBTOON CANVAS 目录缺失');
      return {list, hasNextPage:hasNext(doc, page)};
    }
    // “全部”是两栏摘要，只有选择具体类型后的结果才支持按页搜索。
    if (!type && page > 1) return {list:[], hasNextPage:false};
    const path = base + '/search' + (type ? '/' + type : '');
    const doc = await this.html(path + '?keyword=' + encodeURIComponent(term) + (type ? '&page=' + page : ''));
    const active = httpUrl(doc.selectFirst('a.snb_tab[aria-current="page"]').attr('href'));
    check(active.split('?')[0] === path && parameter(active, 'keyword') === term, 'WEBTOON 搜索类型或关键词不符');
    const list = cards(doc, this.language);
    check(list.length || doc.select('.no_data').length, 'WEBTOON 搜索结果缺失');
    return {list, hasNextPage:!!type && hasNext(doc, page)};
  }

  async getDetail(value) {
    const lang = this.language, work = locationOf(value, lang, false);
    const doc = await this.html(work.url);
    assertDocument(doc, work, lang, false);
    const name = text(doc.selectFirst('.detail_header .subj'));
    check(name, 'WEBTOON 作品缺少书名');
    const cover = doc.selectFirst('meta[property="og:image"]').attr('content');
    const visible = new Set(doc.select('#_listUl li[data-episode-no]').map(row => row.attr('data-episode-no')));
    const section = work.canvas ? 'canvas' : 'webtoon';
    const endpoint = MOBILE + '/api/v1/' + section + '/' + work.title + '/episodes?pageSize=100' +
      (work.canvas ? '&readingLanguageCode=' + lang : '');
    const chapters = new Map();
    let cursor = 0;
    do {
      const data = await this.json(endpoint + (cursor ? '&cursor=' + cursor : ''));
      const rows = data?.result?.episodeList, next = data?.result?.nextCursor;
      check(data?.success === true && Array.isArray(rows) && rows.length, 'WEBTOON 未返回完整的公开章节目录');
      for (const row of rows) {
        const ch = locationOf(row.viewerLink, lang, true);
        check(ch.canvas === work.canvas && ch.title === work.title && ch.episode === String(row.episodeNo),
          'WEBTOON 目录章节归属不符');
        check(typeof row.episodeTitle === 'string' && row.episodeTitle.trim(), 'WEBTOON 章节名称缺失');
        // JSON 标题有时仍含 HTML 实体；显示原名，不用推算的集数替换番外或特别篇。
        const raw = row.episodeTitle.trim();
        const name = raw.includes('&') ? text(new Document('<span>' + raw.replace(/</g, '&lt;') + '</span>').selectFirst('span')) : raw;
        const ms = row.exposureDateMillis;
        chapters.set(ch.url, {name, url:ch.url, dateUpload:Number.isSafeInteger(ms) && ms > 0 ? String(ms) : ''});
        visible.delete(ch.episode);
      }
      // nextCursor 是最后一条的 episodeNo，不是页码。游标不前进时不能提交半份目录。
      check(next === 0 || Number.isSafeInteger(next) && next > cursor && next === rows[rows.length - 1].episodeNo,
        'WEBTOON 目录游标不连续');
      cursor = next;
    } while (cursor);
    check(!visible.size, 'WEBTOON 接口缺少作品页列出的章节');
    // 未开设作者主页的画师没有 .author 链接，作品元数据保留完整署名。
    const author = doc.selectFirst('meta[property="com-linewebtoon:webtoon:author"]').attr('content') ||
      doc.select('.detail_header .author_area .author').map(text).join(', ');
    return {name, link:work.url, imageUrl:cover ? httpUrl(cover, work.url) : '',
      author, genre:doc.select('.detail_header .info .genre').map(text),
      description:text(doc.selectFirst('#_asideDetail p.summary')),
      status:doc.select('.day_info .txt_ico_up').length ? 0 : doc.select('.day_info .txt_ico_completed').length ? 1 : 5,
      chapters:[...chapters.values()].reverse()};
  }

  async getPageList(value) {
    const lang = this.language, ch = locationOf(value, lang, true);
    const doc = await this.html(ch.url);
    assertDocument(doc, ch, lang, true);
    const pages = doc.select('#_imageList > img');
    check(pages.length, 'WEBTOON 本话没有公开的普通页图，请在源站确认付费、App 专属或动态章节');
    // data-url 是原图，src 可能只是占位；同一地址占两个页位时也要保留。
    return pages.map(img => ({url:httpUrl(img.attr('data-url'), ch.url), headers:{Referer:ch.url}}));
  }
}
