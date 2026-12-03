// SPDX-License-Identifier: GPL-3.0-only
// 按 Keiyoushi MangaThemesia 与 NodeLane 浏览器版 Akaza Scans 的公开阅读协议适配 MProvider。
const ORIGIN = 'https://akazascans.org';
const BOOK = /^\/manga\/([^/]+)\/?$/;
const CHAPTER = /^\/[^/]+\/?$/;
const BINDING = '#nodelane-akazascans=';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function permalink(value, pattern) {
  return siteLink(value, pattern).replace(/^[^?]+/, path => path.endsWith('/') ? path : path + '/');
}

// 章节是站根下的独立文章，作品 slug 可能带 -2，不能从章节名反推所属作品。
function ownerBinding(book) {
  const slug = BOOK.exec(book.slice(ORIGIN.length).split('?')[0])[1];
  return BINDING + encodeURIComponent(slug);
}

function cover(element, base) {
  const src = element.attr('data-src') || element.attr('src');
  return src ? httpUrl(src, base) : '';
}

function chapterDate(label) {
  const parts = /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(label);
  if (!parts) return;
  // QuickJS 不保证能解析英文月份；没有确切日期时让 App 保留已有记录。
  const month = MONTHS.indexOf(parts[1]);
  const ms = Date.UTC(+parts[3], month, +parts[2]);
  if (month >= 0 && new Date(ms).getUTCDate() === +parts[2]) return String(ms);
}

class AkazaScans extends HttpSource {
  async listing(page, order, query = '') {
    checkPage(page);
    const url = query
      ? ORIGIN + (page === 1 ? '/' : '/page/' + page + '/') + '?s=' + encodeURIComponent(query)
      : ORIGIN + '/manga/?order=' + order + '&page=' + page;
    const doc = await this.html(url);
    const box = doc.selectFirst(query ? '.postbody .bixbox' : '.postbody .seriesearch');
    if (query) {
      check(text(box.selectFirst('.releases h1')) === "Search '" + query.replace(/\s+/g, ' ') + "'", '返回的搜索页与关键词不符');
    }
    const cards = box.select('.listupd .bs');
    const next = box.selectFirst(query ? '.pagination a.next' : '.hpage a.r').attr('href');
    check(cards.length || (query && !next && text(box.selectFirst('.listupd center h3')) === 'Not Found'),
      '源站作品列表缺失');
    if (next) {
      const path = siteLink(httpUrl(next, url), query ? /^\/page\/\d+\/?$/ : /^\/manga\/?$/).slice(ORIGIN.length);
      const number = query ? /^\/page\/(\d+)/.exec(path) : /[?&]page=(\d+)(?:&|$)/.exec(path);
      check(number && Number(number[1]) === page + 1, '源站列表的下一页不连续');
    }
    const list = cards.map(card => {
      const a = card.selectFirst('.bsx > a');
      const name = text(a.selectFirst('.tt')) || a.attr('title');
      check(name, '作品卡片缺少书名');
      return {name, link:permalink(a.attr('href'), BOOK), imageUrl:cover(a.selectFirst('img'), url)};
    });
    return {list, hasNextPage:!!next};
  }

  getPopular(page) { return this.listing(page, 'popular'); }
  getLatestUpdates(page) { return this.listing(page, 'update'); }
  search(query, page) { return this.listing(page, 'popular', query.trim()); }

  async getDetail(value) {
    const url = permalink(value, BOOK), doc = await this.html(url);
    checkCanonical(doc, url);
    const name = text(doc.selectFirst('.postbody h1.entry-title'));
    check(name, '作品标题缺失');
    const rows = doc.select('.postbody .epcheck #chapterlist > ul > li');
    // 站点按新到旧排列，末行标记 first-chapter；页首的 First 按钮却可能只是 #/ 占位。
    check(rows.length && rows[rows.length - 1].attr('class').split(/\s+/).includes('first-chapter') &&
      !doc.select('.epcheck .pagination, .epcheck .hpage, .epcheck .load-more').length, '章节目录不完整');
    const chapters = new Map(), binding = ownerBinding(url);
    for (const row of rows) {
      const a = row.selectFirst('.eph-num a'), label = text(a.selectFirst('.chapternum'));
      check(label, '章节缺少源站名称');
      const link = permalink(a.attr('href'), CHAPTER);
      const paid = row.select('.text-gold, .fa-coins').length > 0;
      if (!chapters.has(link)) chapters.set(link, {name:(paid ? '🔒 ' : '') + label, url:link + binding,
        dateUpload:chapterDate(text(a.selectFirst('.chapterdate')))});
    }
    const latest = doc.selectFirst('.lastend .inepcx:last-child a').attr('href');
    if (latest && !latest.startsWith('#')) {
      check(permalink(latest, CHAPTER) === chapters.keys().next().value, '章节目录缺少源站最新章');
    }
    const info = {};
    for (const row of doc.select('.postbody .infotable tr')) {
      const cells = row.select('td');
      if (cells.length === 2) info[text(cells[0])] = text(cells[1]);
    }
    return {name, link:url, imageUrl:cover(doc.selectFirst('.seriestucontl .thumb img'), url),
      description:text(doc.selectFirst('.postbody [itemprop="description"]')), author:info.Author, artist:info.Artist,
      genre:doc.select('.seriestugenre a').map(text),
      status:({ongoing:0, completed:1, hiatus:2, dropped:3, cancelled:3})[info.Status?.toLowerCase()] ?? 5,
      chapters:[...chapters.values()]};
  }

  async getPageList(value) {
    const url = permalink(value, CHAPTER), doc = await this.html(url);
    checkCanonical(doc, url);
    check(!doc.select('.lock-card .lock-status').length, '本章已锁定，请在源站确认阅读权限');
    const owners = doc.select('.chapterbody .allc a[href]');
    check(owners.length === 1, '阅读页缺少所属作品');
    const book = permalink(owners[0].attr('href'), BOOK);
    const marker = value.indexOf(BINDING);
    check(marker < 0 || value.slice(marker) === ownerBinding(book), '阅读页不属于所选作品');

    // JSON 字符串内可有括号；只取 run 的字面参数，不吞入其后的章节菜单脚本。
    const call = /\bts_reader\s*\.\s*run\s*\(\s*(\{(?:[^"()]|"(?:\\.|[^"\\])*")*\})\s*\)/g;
    const calls = doc.select('script:not([src])').flatMap(script => [...script.text.matchAll(call)]);
    check(calls.length === 1, '阅读器未提供完整的图片清单');
    let data;
    try { data = JSON.parse(calls[0][1]); } catch { throw Error('阅读器图片清单不是有效 JSON'); }
    check(data.mode === 'full' && !data.protected && !data.is_novel && !data.unlock_token,
      '本章未开放完整漫画正文');
    const pages = doc.select('.chapterbody #readerarea img').map(img => httpUrl(img.attr('src'), url));
    // 只有 Server 2 时默认名仍可能写 Server 1。按公开 DOM 逐页核对清单，保留重复页位。
    check(pages.length && Array.isArray(data.sources) && data.sources.some(source =>
      Array.isArray(source?.images) && source.images.length === pages.length &&
      source.images.every((src, i) => httpUrl(src, url) === pages[i])), '正文图片与阅读器清单不一致');
    return pages.map(src => ({url:src, headers:{Referer:url}}));
  }
}
