// SPDX-License-Identifier: GPL-3.0-only
// NodeLane divascans; corresponding source: sources/divascans/0.2.1/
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
  // SPDX-License-Identifier: GPL-3.0-only
function findFlightRecord(scripts, accepts) {
  // Next.js 可将一条记录分到多个文本帧。只读取 JSON，不求值网页脚本。
  let stream = '';
  for (const script of scripts) {
    const match = /^\s*self\.__next_f\.push\((\[[\s\S]*\])\);?\s*$/.exec(script.textContent ?? script.text);
    if (!match) continue;
    const chunk = JSON.parse(match[1]);
    if (chunk[0] === 1 && typeof chunk[1] === 'string') stream += chunk[1];
  }
  function find(value) {
    if (!value || typeof value !== 'object') return;
    if (accepts(value)) return value;
    for (const child of Object.values(value)) {
      const hit = find(child);
      if (hit) return hit;
    }
  }
  for (const line of stream.split('\n')) {
    const match = /^[\da-f]+:([[{].*)$/i.exec(line);
    if (!match) continue;
    let record;
    try { record = JSON.parse(match[1]); } catch { continue; }
    const hit = find(record);
    if (hit) return hit;
  }
  return null;
}
  const data = findFlightRecord(doc.select('script:not([src])'), value => value.series &&
    (field === 'chapters' ? Array.isArray(value.chapters) && 'currentPage' in value : value.chapter && 'isUnlocked' in value));
  if (data) return data;
  throw Error('页面缺少可识别的作品或阅读数据');
}

class DivaScans extends HttpSource {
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
    // SPDX-License-Identifier: GPL-3.0-only
function findFlightRecord(scripts, accepts) {
  // Next.js 可将一条记录分到多个文本帧。只读取 JSON，不求值网页脚本。
  let stream = '';
  for (const script of scripts) {
    const match = /^\s*self\.__next_f\.push\((\[[\s\S]*\])\);?\s*$/.exec(script.textContent ?? script.text);
    if (!match) continue;
    const chunk = JSON.parse(match[1]);
    if (chunk[0] === 1 && typeof chunk[1] === 'string') stream += chunk[1];
  }
  function find(value) {
    if (!value || typeof value !== 'object') return;
    if (accepts(value)) return value;
    for (const child of Object.values(value)) {
      const hit = find(child);
      if (hit) return hit;
    }
  }
  for (const line of stream.split('\n')) {
    const match = /^[\da-f]+:([[{].*)$/i.exec(line);
    if (!match) continue;
    let record;
    try { record = JSON.parse(match[1]); } catch { continue; }
    const hit = find(record);
    if (hit) return hit;
  }
  return null;
}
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

return DivaScans;
})();
