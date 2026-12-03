// SPDX-License-Identifier: GPL-3.0-only
// 列表参数、分页及章节字段参考 Keiyoushi DivaScans / VineTheme（Apache-2.0）。
const ORIGIN = 'https://divascans.org';
const BOOK = /^\/series\/comic\/[^/]+$/;
const CHAPTER = /^\/series\/comic\/[^/]+\/chapter\/[^/]+$/;

function bookFrom(series) {
  const slug = series?.urlSlug || series?.slug;
  check(typeof slug === 'string' && slug && typeof series.title === 'string' && series.title.trim(), '作品身份或标题缺失');
  return {name:series.title, link:siteLink('/series/comic/' + slug, BOOK),
    imageUrl:series.coverImage ? httpUrl(series.coverImage) : ''};
}

function pageData(doc, field) {
  /* inline flight-data.js */
  const data = findFlightRecord(doc.select('script:not([src])'), value => value.series &&
    (field === 'chapters' ? Array.isArray(value.chapters) && 'currentPage' in value : value.chapter && 'isUnlocked' in value));
  if (data) return data;
  throw Error('页面缺少可识别的作品或阅读数据');
}

class DivaScans extends HttpSource {
  browserMangaPreview(context) {
    /* inline browser-dom.js */
    /* inline flight-data.js */
    const p = browserDom(context);
    const m = /^(\/series\/comic\/([^/]+))(?:\/chapter\/([^/]+))?$/.exec(p.target.pathname);
    if (!m) return null;
    // 首页卡片的 ref 只记录入口，书架使用列表和详情共同的作品路径。
    if (p.anchor && !m[3]) return p.series(m[1], {cards:['a', 'a', 'h3']});
    if (p.anchor ? p.canonical?.pathname !== m[1] : p.canonical?.pathname !== p.target.pathname) return null;
    const data = findFlightRecord(p.doc.querySelectorAll('script:not([src])'), row =>
      (row.series?.urlSlug || row.series?.slug) === decodeURIComponent(m[2]) &&
      (m[3] && !p.anchor ? String(row.chapter?.number) === m[3] :
        Array.isArray(row.chapters) && (!m[3] || row.chapters.some(ch => String(ch.number) === m[3]))));
    if (!data || data.dmcaTakenDown && !data.hasDmcaFullAccess) return null;
    return p.result(m[1], data.series.title, p.one('meta[property="og:image"]'), m[3] && 'Chapter ' + m[3]);
  }
  async listing(page, sort, query = '') {
    checkPage(page);
    const url = ORIGIN + '/api/series?contentMode=comics&limit=24&page=' + page +
      (sort ? '&sort=' + sort : '') + (query ? '&q=' + encodeURIComponent(query) : '');
    const {data, meta} = await this.json(url);
    check(Array.isArray(data) && meta?.page === page && Number.isInteger(meta.totalPages) &&
      meta.hasMore === (page < meta.totalPages) && (data.length || page > meta.totalPages), '作品列表或分页状态不完整');
    return {list:data.map(bookFrom), hasNextPage:meta.hasMore};
  }
  getPopular(page) { return this.listing(page, 'popular'); }
  getLatestUpdates(page) { return this.listing(page, 'updated'); }
  search(query, page) { return this.listing(page, '', query.trim()); }

  async getDetail(value) {
    const url = siteLink(value, BOOK), path = url.split('?')[0];
    const chapters = new Map();
    let detail, total, lastPage;
    for (let page = 1; ; page++) {
      const doc = await this.html(url + (url.includes('?') ? '&' : '?') + 'sort=desc&page=' + page);
      checkCanonical(doc, url);
      const data = pageData(doc, 'chapters'), book = bookFrom(data.series);
      check(book.link === path && data.currentPage === page, '目录页码或作品身份不符');
      check(!data.dmcaTakenDown || data.hasDmcaFullAccess, '源站已下架该作品');
      if (page === 1) {
        total = data.series.chapterCount;
        lastPage = data.totalPages;
        check(Number.isSafeInteger(total) && total >= 0 && Number.isSafeInteger(lastPage) &&
          (lastPage >= 1 || lastPage === 0 && total === 0), '源站章节计数无效');
        const states = {ONGOING:0, COMPLETED:1, HIATUS:2, DROPPED:3, CANCELLED:3, DISCONTINUED:3};
        detail = {...book, link:url, description:text(doc.selectFirst('[id$="-content-synopsis"]')) ||
          doc.selectFirst('meta[property="og:description"]').attr('content'),
          status:states[data.series.status] ?? 5, genre:(data.series.genres || []).map(g => g.name).filter(Boolean)};
      } else {
        check(data.totalPages === lastPage && data.series.chapterCount === total, '目录总数发生变化，请重试');
      }
      const before = chapters.size;
      for (const chapter of data.chapters) {
        check(Number.isFinite(chapter.number), '章节编号缺失');
        const link = path + '/chapter/' + chapter.number;
        // 网页同时显示编号和独立副标题；漏掉编号会把 Season Finale 当成第一章。
        const label = (chapter.title || '').trim(), prefix = 'Chapter ' + chapter.number;
        const numbered = /^(?:chapter|ch\.?)\s*(\d+(?:\.\d+)?)(?![\d.])/i.exec(label);
        let title = prefix;
        if (label && label !== String(chapter.number)) title = numbered && +numbered[1] === chapter.number ? label : prefix + ' ' + label;
        chapters.set(link, {name:(chapter.isLocked ? '🔒 ' : '') + title, url:link, dateUpload:uploadDate(chapter.publishedAt)});
      }
      if (page >= lastPage) break;
      check(chapters.size > before, '目录重复或缺页');
    }
    check(chapters.size === total, '章节目录与源站总数不一致');
    return {...detail, chapters:[...chapters.values()]};
  }

  async getPageList(value) {
    const url = siteLink(value, CHAPTER), doc = await this.html(url);
    checkCanonical(doc, url);
    const data = pageData(doc, 'chapter'), book = bookFrom(data.series), chapter = data.chapter;
    check(book.link + '/chapter/' + chapter.number === url.split('?')[0], '阅读页与所选章节不符');
    check(data.isUnlocked === true, '本章需要在源站解锁');
    check(Array.isArray(chapter.pages) && chapter.pages.length, '阅读页没有正文图片');
    return chapter.pages.map((page, i) => {
      check(page.pageNumber === i + 1, '正文页位不连续');
      // 裁片、加密或仅预览的数据不能作为完整原图交付。
      check(!page.isRedacted && !page.isEncrypted && !page.hasFragments && !page.fragmentMap &&
        !page.hasStrips && !page.tiles?.length, '本章包含受限或分片图片，当前阅读器无法完整显示');
      return {url:httpUrl(page.imageUrl, url), headers:{Referer:url}};
    });
  }
}
