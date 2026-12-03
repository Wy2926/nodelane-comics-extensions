// SPDX-License-Identifier: GPL-3.0-only
class SourceExtension extends MProvider {
  browserMangaPreview(context) {
    /* inline browser-dom.js */
    const p = browserDom(context), book = /^\/comic\/([^/]+)\/?$/;
    const targetBook = book.exec(p.target.pathname);
    if (p.anchor && targetBook) return p.card('.comics-card', 'a.comics-card__poster', '.comics-card__title', 'amp-img, img');
    const current = book.exec(p.page.pathname), canonical = book.exec(p.canonical?.pathname);
    if (!current || !canonical) return null;
    // 别名只取作品页自己声明的最新章；书架沿用插件用来打开该页的作品地址。
    const latest = p.one('meta[name="og:novel:latest_chapter_url"],meta[property="og:novel:latest_chapter_url"]');
    const alias = /\/comic\/chapter\/([^/]+)\//.exec(latest?.content)?.[1];
    if (canonical[1] !== current[1] && alias !== current[1]) return null;
    if (p.anchor) {
      const id = p.target.searchParams.get('comic_id');
      if (!p.anchor.closest('.comics-chapters') || p.target.pathname !== '/user/page_direct' ||
          ![current[1], canonical[1], alias].filter(Boolean).some(value => decodeURIComponent(value) === id)) return null;
    }
    return p.result(p.page.pathname + p.page.search, p.text(p.one('h1.comics-detail__title')),
      p.one('meta[name="og:image"],meta[property="og:image"]'), p.text(p.anchor));
  }
  constructor() {super();this.client=new Client({timeout:25,connectTimeout:10});}
  get supportsLatest() {return true;}
  getHeaders() {return {Referer:BZ_ORIGIN+'/',Accept:'text/html'};}
  getSourcePreferences() {return [];}
  getFilterList() {
    return [{type_name:'HeaderFilter',name:'关键词搜索不应用筛选；最新为网站最新上架'},...BZ_FILTERS.map(([type,name,values])=>({type,name,type_name:'SelectFilter',state:0,values:values.map(([name,value])=>({name,value,type_name:'SelectOption'}))}))];
  }
  async read(url) {
    let response=await this.client.get(url,this.getHeaders());
    if (bzGatekeeperRequired(response)) response=await this.readVerified(url,response);
    const body=response.body||'',headers=Object.fromEntries(Object.entries(response.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));
    if (bzGatekeeperRequired(response)) throw bzError('verification','Gatekeeper 验证后仍拒绝访问，请打开来源网页完成后重试');
    if (headers['cf-mitigated']==='challenge' || /<title>\s*Just a moment|id=["']challenge-form["']|Sorry, you have been blocked/i.test(body)) throw bzError('verification','Cloudflare 验证或封禁，请在来源网页处理后重试');
    if (response.statusCode===429) throw bzError('rate-limit','请求过于频繁，请稍后重试');
    if (response.statusCode===401 || response.statusCode===403) throw bzError('access','源站拒绝访问，请在来源网页核对');
    if (response.statusCode!==200) throw bzError('http','请求失败（HTTP '+response.statusCode+'）');
    return body;
  }
  async readVerified(url,response) {
    bzRequire(typeof evaluateJavascriptViaWebview==='function','verification','网站需要 Gatekeeper 验证，请更新 App 或打开来源网页完成后重试');
    let pageUrl=url,data;
    try {data=JSON.parse(response.body);} catch (_) { /* Navigation challenges are HTML. */ }
    if(data?.challenge_url)pageUrl=bzUrl(data.challenge_url,url);
    const origin=/^https?:\/\/[^/]+/i.exec(url)[0];
    bzRequire(pageUrl.startsWith(origin+'/'),'verification','Gatekeeper 验证地址与来源不一致');
    // Serialize challenged requests so multiple workers cannot invalidate the same browser ticket.
    const pending=(this.verification||Promise.resolve()).catch(()=>{}).then(async()=>{
      const script='('+bzRunVerifiedPage.toString()+')('+JSON.stringify(url)+');';
      const raw=await evaluateJavascriptViaWebview(pageUrl,this.getHeaders(),[script],180);
      bzRequire(raw,'verification','Gatekeeper 自动验证未返回结果或已超时，请在来源网页处理后重试');
      let result;try {result=JSON.parse(raw);} catch (_) {throw bzError('verification','验证网页返回的数据无法解析');}
      bzRequire(result && result.ok===true && result.response && Number.isInteger(result.response.statusCode) && typeof result.response.body==='string','verification',result?.error||'验证网页返回的数据不完整');
      return result.response;
    });
    this.verification=pending;
    try {return await pending;} finally {if(this.verification===pending)this.verification=null;}
  }
  async listing(page,filters=[]) {
    bzRequire(Number.isInteger(page) && page>=1,'page','页码应从 1 开始');
    const params={type:'all',region:'all',state:'all',filter:'*',page,limit:36,language:'cn'};
    for(const filter of filters) {const def=BZ_FILTERS.find(([type])=>type===filter.type);if(def){bzRequire(def[2][filter.state],'filter','筛选选项无效，请重置筛选');params[filter.type]=def[2][filter.state][1];}}
    return bzApiList(await this.read(BZ_ORIGIN+'/api/bzmhq/amp_comic_list?'+Object.entries(params).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')));
  }
  getPopular(page) {return this.listing(page);}
  async getLatestUpdates(page) {return page>1?{list:[],hasNextPage:false}:bzHtmlList(await this.read(BZ_ORIGIN+'/list/new'));}
  async search(query,page,filters=[]) {query=query.trim();if(!query)return this.listing(page,filters);return page>1?{list:[],hasNextPage:false}:bzHtmlList(await this.read(BZ_ORIGIN+'/search?q='+encodeURIComponent(query)),true);}
  async getDetail(url) {const loc=bzLocation(url);return bzDetail(await this.read(loc.url),loc);}
  async routeImages(pages) {
    if (!pages.some(page=>BZ_IMAGE_ORIGIN.test(page.url))) return pages;
    // Match the website's node selection without executing its script or downloading probe pixels.
    // Retry selection for each chapter load; a failed probe must not pin a broken route.
    for (const suffix of BZ_IMAGE_ROUTES) {
      try {
        const response=await this.client.head('https://s1'+suffix+BZ_IMAGE_PROBE,this.getHeaders());
        const type=Object.entries(response.headers||{}).find(([key])=>key.toLowerCase()==='content-type')?.[1]||'';
        if (response.statusCode!==200 || !/^image\//i.test(type)) continue;
        return pages.map(page=>({...page,url:page.url.replace(BZ_IMAGE_ORIGIN,(_,prefix)=>prefix+suffix)}));
      } catch (_) { /* The next source-declared node may still be reachable. */ }
    }
    return pages;
  }
  async getPageList(url) {
    const loc=bzLocation(url,true),pages=[];let next=loc.url,total,part=1;
    do {const result=bzReader(await this.read(bzReaderUrl(next)),loc,part,total);pages.push(...result.pages);next=result.next;total=result.total;part++;} while(next);
    return this.routeImages(pages);
  }
}
