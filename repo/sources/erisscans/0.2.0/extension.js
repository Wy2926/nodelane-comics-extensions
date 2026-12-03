// SPDX-License-Identifier: GPL-3.0-only
// 作品卡片、目录及 uid 阅读协议改编自 Keiyoushi ErisScans / Keyoapp（Apache-2.0）。
const ORIGIN = 'https://erisscans.com';
const BOOK = /^\/series\/[^/]+\/?$/;
const CHAPTER = /^\/chapter\/[^/]+-[^/]+\/?$/;

function bookFrom(card) {
  const a = card.selectFirst('a[href*="/series/"][title]'), name = a.attr('title');
  check(name, '作品卡片缺少书名');
  const link = siteLink(a.attr('href'), BOOK);
  const style = card.selectFirst('[style*="background-image"]').attr('style');
  const cover = /url\(\s*['"]?([^)'"]+)/i.exec(style)?.[1];
  return {name, link, imageUrl:cover ? httpUrl(cover, link) : ''};
}

class ErisScans extends HttpSource {
  browserMangaPreview(context) {
    /* inline browser-dom.js */
    const p = browserDom(context);
    const book = /^\/series\/([^/]+)\/?$/;
    const fromPage = book.exec(p.canonical?.pathname);
    const owner = p.one('#chapter_header a[href*="/series/"]');
    const series = book.exec(p.target.pathname) || fromPage || book.exec(p.href(owner)?.pathname);
    if (!series) return null;
    if (fromPage && (!p.anchor || !book.test(p.target.pathname)) && !p.one('#chapters')) return null;
    if (!book.test(p.target.pathname) && !p.target.pathname.startsWith('/chapter/' + series[1] + '-')) return null;
    if (p.anchor?.closest('[data-type="novel" i]')) return null;
    return p.series(series[0], {
      title:'h1', image:'meta[property="og:image"]', chapters:'#chapters',
      cards:['.poster-grid > button, .latest-poster, #searched_series_page > button', 'a[href*="/series/"][title]'],
      parent:'#chapter_header a[href*="/series/"]',
    });
  }
  async listing(page, path, selector, term = '') {
    checkPage(page);
    if (page > 1) return {list:[], hasNextPage:false};
    const doc = await this.html(ORIGIN + path);
    const cards = doc.select(selector);
    check(cards.length, '源站作品列表缺失');
    // /series 即使带 q 也返回所有卡片，网页按包含别名的 title 在本地筛选。
    const list = cards.filter(c => c.attr('data-type').toLowerCase() !== 'novel' &&
      (!term || c.attr('title').toLowerCase().includes(term.toLowerCase()))).map(bookFrom);
    return {list, hasNextPage:false};
  }
  getPopular(page) { return this.listing(page, '/', '.poster-grid > button'); }
  getLatestUpdates(page) { return this.listing(page, '/latest', '.latest-poster'); }
  search(query, page) {
    const term = query.trim();
    return this.listing(page, '/series/' + (term ? '?q=' + encodeURIComponent(term) : ''), '#searched_series_page > button', term);
  }

  async getDetail(value) {
    const url = siteLink(value, BOOK), doc = await this.html(url);
    checkCanonical(doc, url);
    const name = text(doc.selectFirst('h1')), owner = url.slice(ORIGIN.length).split(/[/?]/)[2];
    const total = doc.select('.text-nowrap').map(text).map(s => /^([\d,]+)\s+Chapters?$/i.exec(s)).find(Boolean);
    check(name && total && doc.select('#chapters').length, '作品标题或章节总数缺失');
    const chapters = new Map();
    for (const a of doc.select('#chapters a[href]')) {
      const link = siteLink(a.attr('href'), CHAPTER), label = a.attr('title') || text(a.selectFirst('.text-sm'));
      check(link.startsWith(ORIGIN + '/chapter/' + owner + '-') && label, '章节不属于所选作品');
      const paid = a.select('img[alt="Coin"]').length > 0;
      const date = a.attr('d');
      // “几小时前”不是确切上传日期，保留已有记录；绝对日期按源站字段解析。
      const chapter = {name:(paid ? '🔒 ' : '') + label, url:link};
      const match = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(date);
      if (match) {
        const month = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(match[1]);
        if (month >= 0) chapter.dateUpload = String(Date.UTC(+match[3], month, +match[2]));
      }
      chapters.set(link, chapter);
    }
    check(chapters.size === Number(total[1].replace(/,/g, '')), '章节目录与源站总数不一致');
    const cover = doc.selectFirst('meta[property="og:image"]').attr('content');
    const states = {ongoing:0, completed:1, hiatus:2, dropped:3};
    const state = doc.select('.font-medium + .uppercase').map(e => text(e).toLowerCase()).find(s => s in states);
    return {name, link:url, imageUrl:cover ? httpUrl(cover, url) : '', description:text(doc.selectFirst('#expand_content p')),
      status:states[state] ?? 5, genre:doc.select('a[href*="genre="]').map(a => text(a).replace(/,\s*$/, '')),
      chapters:[...chapters.values()]};
  }

  async getPageList(value) {
    const url = siteLink(value, CHAPTER), doc = await this.html(url);
    checkCanonical(doc, url);
    const images = doc.select('#pages > img');
    if (!images.length) {
      check(!/early access chapter|purchase the chapter/i.test(text(doc.selectFirst('body'))), '本章需要在源站登录或购买');
      throw Error('阅读页缺少正文图片');
    }
    const book = siteLink(doc.selectFirst('#chapter_header a[href*="/series/"]').attr('href'), BOOK);
    check(url.startsWith(ORIGIN + '/chapter/' + book.slice(ORIGIN.length).split(/[/?]/)[2] + '-'), '阅读页的作品归属不一致');
    // uid 对应脚本里的图片模板；src 可能只是占位图。只提取模板，不执行脚本。
    const template = doc.select('script').map(s => /realUrl\s*=\s*`([^`$]+)\$\{uid\}([^`$]*)`/.exec(s.text)).find(Boolean);
    return images.map((img, i) => {
      const uid = img.attr('uid'), count = img.attr('count');
      check(!count || count === String(i), '正文页位不连续');
      check(!uid || template, '阅读页的图片地址模板无法识别');
      const src = uid ? template[1] + uid + template[2] : img.attr('data-lazy-src') || img.attr('data-src') || img.attr('src');
      check(!/\/assets\/images\/placeholder\.svg\b/.test(src), '正文只有占位图');
      return {url:httpUrl(src, url), headers:{Referer:url}};
    });
  }
}
