import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {mockPlugin} from './helpers/runtime.mjs';

const detail = await readFile(new URL('./fixtures/webtoons-detail.html', import.meta.url), 'utf8');
const reader = await readFile(new URL('./fixtures/webtoons-reader.html', import.meta.url), 'utf8');
const work = '/zh-hant/canvas/sky/list?title_no=42';
const episode = n => '/zh-hant/canvas/sky/extra/viewer?title_no=42&episode_no=' + n + '&readingLanguageCode=zh-hant';
const page = (n, next) => ({statusCode:200, body:JSON.stringify({success:true, result:{
  episodeList:[{episodeNo:n, episodeTitle:'番外 &amp; 特別篇', viewerLink:episode(n)}], nextCursor:next,
}})});

test('each language browses its own rankings and keeps the two catalog namespaces separate', async () => {
  for (const lang of ['en','zh-hant','id','th','es','fr','de']) {
    const slug = lang === 'en' ? 'webtoons' : 'webtoons-' + lang;
    const {plugin, requests} = await mockPlugin(slug, ({url}) => ({statusCode:200, body:`<html>
      <head><link rel="canonical" href="${url}"></head><body><ul class="webtoon_list">
      ${['drama','canvas'].map(section => `<li><a href="/${lang}/${section}/sky/list?title_no=7"><strong class="title">Sky</strong></a></li>`).join('')}
      </ul></body></html>`}));
    const result = await plugin.getPopular(4);
    assert.equal(requests[0].url, `https://www.webtoons.com/${lang}/ranking/canvas`);
    assert.equal(result.list.length, 2);
    assert.equal(result.hasNextPage, false);
    assert.equal((await plugin.getPopular(5)).list.length, 0);
    assert.equal(requests.length, 1);
  }
});

test('CANVAS search follows the next group of pages and distinguishes empty from broken markup', async () => {
  const path = '/en/search/canvas?keyword=sky';
  const active = `<a class="snb_tab" aria-current="page" href="${path}">Canvas</a>`;
  const hit = '<ul class="webtoon_list"><li><a href="/en/canvas/sky/list?title_no=42"><strong class="title">Sky</strong></a></li></ul>';
  const bodies = [active + hit + `<a class="pagination" aria-current="true" href="#">10</a><button class="next" data-url-to="${path}&amp;page=11"></button>`, active];
  const {plugin, requests} = await mockPlugin('webtoons', (_, n) => ({statusCode:200, body:`<html><body>${bodies[n-1]}</body></html>`}));
  const filters = plugin.getFilterList();
  filters[0].state = 2;
  assert.equal((await plugin.search('sky', 10, filters)).hasNextPage, true);
  assert.equal(requests[0].url, 'https://www.webtoons.com' + path + '&page=10');
  await assert.rejects(plugin.search('sky', 1, filters), /搜索结果缺失/);
});

test('a failed chapter cursor can be retried without losing the catalog, special names or language', async () => {
  const html = {statusCode:200, body:detail};
  const responses = [html, page(1,1), {statusCode:429, body:''}, html, page(1,1), page(9,0)];
  const {plugin, requests} = await mockPlugin('webtoons-zh-hant', (_, n) => responses[n-1]);
  await assert.rejects(plugin.getDetail(work), /限流/);
  const {chapters} = await plugin.getDetail(work);
  assert.deepEqual(Array.from(chapters, c => c.url), [9,1].map(n => 'https://www.webtoons.com' + episode(n)));
  assert.deepEqual(Array.from(chapters, c => c.name), ['番外 & 特別篇','番外 & 特別篇']);
  assert.match(requests.at(-1).url, /\/api\/v1\/canvas\/42\/episodes\?pageSize=100&readingLanguageCode=zh-hant&cursor=1$/);
});

test('wrong-series rows, a repeated cursor and a prematurely terminated catalog fail explicitly', async () => {
  const foreign = page(9,0);
  foreign.body = foreign.body.replace('title_no=42', 'title_no=99');
  for (const [responses, message] of [
    [[foreign], /归属/], [[page(1,1),page(1,1)], /游标/], [[page(1,0)], /缺少作品页/],
  ]) {
    const {plugin} = await mockPlugin('webtoons-zh-hant', (_, n) => n === 1 ? {statusCode:200, body:detail} : responses[n-2]);
    await assert.rejects(plugin.getDetail(work), message);
  }
});

test('a reader cannot substitute a different episode, an app-only page or a placeholder', async () => {
  const bodies = [reader.replace('episode_no=9','episode_no=1'), reader.replace('id="_imageList"', 'id="appOnly"'),
    reader.replace('data-url=', 'data-missing=')];
  const {plugin, requests} = await mockPlugin('webtoons-zh-hant', (_, n) => ({statusCode:200, body:bodies[n-1]}));
  for (const message of [/归属/, /没有公开/, /地址缺失/]) await assert.rejects(plugin.getPageList(episode(9)), message);
  await assert.rejects(plugin.getPageList(episode(9).replace('/zh-hant/', '/en/')), /来源语言/);
  assert.equal(requests.length, 3);
});
