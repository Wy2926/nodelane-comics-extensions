// SPDX-License-Identifier: GPL-3.0-only
// NodeLane akazascans; corresponding source: sources/akazascans/0.1.0/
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

return AkazaScans;
})();
