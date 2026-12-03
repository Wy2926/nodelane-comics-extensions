// SPDX-License-Identifier: GPL-3.0-only
// NodeLane erisscans; corresponding source: sources/erisscans/0.2.0/
const DefaultExtension = (() => {
/*
Upstream copyright 2015 Javier Tomás and Keiyoushi/Tachiyomi contributors.
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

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

return ErisScans;
})();
