// SPDX-License-Identifier: GPL-3.0-only
// 列表协议和选择器改编自 Keiyoushi Comicaso（Apache-2.0）。
const ORIGIN = 'https://comicaso.co';
const BOOK = /^\/manga\/[^/]+\/?$/;
const CHAPTER = /^\/read\/[^/]+\/\d+\/?$/;

function cards(elements) {
  return elements.map(card => {
    const link = siteLink(card.attr('href'), BOOK), name = text(card.selectFirst('h3'));
    const cover = card.selectFirst('img').attr('src');
    check(name, '作品卡片缺少书名');
    return {link, name, imageUrl:cover ? httpUrl(cover, link) : ''};
  });
}

class Comicaso extends HttpSource {
  browserMangaPreview(context) {
    /* inline browser-dom.js */
    const p = browserDom(context);
    const book = /^\/manga\/([^/]+)\/?$/.exec(p.target.pathname);
    const chapter = /^\/read\/([^/]+)\/(\d+)\/?$/.exec(p.target.pathname);
    if ((!book && !chapter) || p.one('[data-detail-track]')) return null;
    const link = '/manga/' + (book || chapter)[1];
    if (chapter && !p.anchor) {
      // 原站阅读历史分别保存书名和章名；只有 slug 与章节 ID 同时相符才能加入书架。
      const meta = p.one('#reader-history-data')?.dataset;
      if (meta?.mangaSlug !== decodeURIComponent(chapter[1]) || meta.chapterId !== chapter[2]) return null;
      return p.result(link, meta.mangaTitle, null, meta.chapterLabel);
    }
    return p.series(link, {
      title:'h1.detail-title', image:'img.detail-cover', chapters:'a.detail-chapter-row',
      cards:['a.trending-card, a.card', 'a', 'h3'],
    });
  }
  async getPopular(page) {
    checkPage(page);
    if (page > 1) return {list:[], hasNextPage:false};
    const doc = await this.html(ORIGIN + '/?scope=general&period=all');
    const list = cards(doc.select('a.trending-card'));
    check(list.length, '热门作品列表缺失');
    return {list, hasNextPage:false};
  }
  getLatestUpdates(page) { return this.search('', page); }

  async search(query, page) {
    checkPage(page);
    // 浏览接口使用固定的 24 项偏移量；首页热榜本身没有下一页。
    const offset = (page - 1) * 24, term = query.trim();
    const data = await this.json(ORIGIN + '/api/catalog-more?view=browse&scope=general&offset=' + offset +
      (term ? '&q=' + encodeURIComponent(term) : ''));
    check(typeof data?.html === 'string' && typeof data.hasMore === 'boolean', '搜索接口未返回有效列表');
    const list = cards(new Document(data.html).select('.home-grid-item > a.card'));
    check(list.length || !data.html.trim(), '作品列表解析失败');
    check(!data.hasMore || list.length === 24 && data.nextOffset === offset + 24, '搜索分页不连续');
    return {list, hasNextPage:data.hasMore};
  }

  async getDetail(value) {
    const url = siteLink(value, BOOK), doc = await this.page(url);
    checkCanonical(doc, url);
    const name = text(doc.selectFirst('h1.detail-title')), total = text(doc.selectFirst('#chapters-heading small'));
    check(name && /^\d+$/.test(total), '作品标题或章节总数缺失');
    const slug = url.slice(ORIGIN.length).split(/[/?]/)[2], chapters = new Map();
    for (const row of doc.select('a.detail-chapter-row')) {
      const link = siteLink(row.attr('href'), CHAPTER), parts = link.slice(ORIGIN.length).split(/[/?]/);
      const label = text(row.selectFirst('strong'));
      check(parts[2] === slug && parts[3] === row.attr('data-chapter-id') && label, '目录章节归属或编号不一致');
      chapters.set(link, {name:label, url:link, dateUpload:uploadDate(row.selectFirst('time').attr('datetime'))});
    }
    check(chapters.size === Number(total), '章节目录与源站总数不一致');
    const cover = doc.selectFirst('img.detail-cover').attr('src');
    const facts = new Map(doc.select('.detail-facts div').map(e => [text(e.selectFirst('dt')), text(e.selectFirst('dd'))]));
    const states = {berjalan:0, tamat:1, hiatus:2};
    const state = doc.select('.detail-capsules span').map(s => text(s).toLowerCase()).find(s => s in states);
    return {name, link:url, imageUrl:cover ? httpUrl(cover, url) : '', description:text(doc.selectFirst('p.synopsis')),
      author:facts.get('Author'), artist:facts.get('Artist'), genre:doc.select('.detail-genres a').map(text),
      status:states[state] ?? 5, chapters:[...chapters.values()]};
  }

  async page(url) {
    const doc = await this.html(url);
    check(!doc.select('[data-detail-track]').length, '请在 App 内置浏览器打开该章节，完成 Comicaso 滑块验证后重试');
    return doc;
  }

  async getPageList(value) {
    const url = siteLink(value, CHAPTER), doc = await this.page(url);
    const [, , slug, id] = url.slice(ORIGIN.length).split(/[/?]/);
    const meta = doc.selectFirst('#reader-history-data');
    // 原站用这两个字段保存阅读进度；遇到跳转时不能交付另一章的图片。
    check(meta.attr('data-chapter-id') === id && meta.attr('data-manga-slug') === slug, '阅读页与请求的作品或章节不符');
    const images = doc.select('#reader-images img');
    check(images.length, '阅读页缺少正文图片');
    return images.map(img => ({url:httpUrl(img.attr('data-src') || img.attr('data-offline-src') || img.attr('src'), url),
      headers:{Referer:url}}));
  }
}
