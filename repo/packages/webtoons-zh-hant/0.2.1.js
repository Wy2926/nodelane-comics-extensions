// SPDX-License-Identifier: GPL-3.0-only
// NodeLane webtoons-zh-hant; corresponding source: sources/webtoons-zh-hant/0.2.1/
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

return Webtoons;
})();
