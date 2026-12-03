import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {mockPlugin} from './helpers/runtime.mjs';

const fixture = name => readFile(new URL('./fixtures/' + name, import.meta.url), 'utf8');
const ok = body => ({statusCode:200, body});

test('Akaza browse uses the site order and search only accepts a confirmed empty list', async () => {
  const list = `<div class="listupd"><div class="bs"><div class="bsx"><a href="/manga/sky/" title="Sky"></a></div></div></div>`;
  const next = '<div class="hpage"><a class="r" href="?page=2&amp;order=popular">Next</a></div>';
  const empty = `<div class="releases"><h1>Search 'Sea'</h1></div><div class="listupd"><center><h3>Not Found</h3></center></div>`;
  const bodies = [list + next, list, empty, empty.replace('Not Found', '')];
  const {plugin, requests} = await mockPlugin('akazascans', (_, n) => ok(
    `<html><body><div class="postbody"><div class="bixbox seriesearch">${bodies[n - 1]}</div></div></body></html>`));
  assert.equal((await plugin.getPopular(1)).hasNextPage, true);
  assert.equal((await plugin.getLatestUpdates(2)).hasNextPage, false);
  assert.equal((await plugin.search('Sea', 1)).list.length, 0);
  await assert.rejects(plugin.search('Sea', 1), /作品列表缺失/);
  assert.deepEqual(requests.slice(0, 2).map(r => new URL(r.url).search), ['?order=popular&page=1', '?order=update&page=2']);
});

test('Akaza rejects a partial catalog and preserves the owner, edition and labels on retry', async () => {
  const detail = await fixture('akazascans-detail.html');
  const {plugin} = await mockPlugin('akazascans', (_, n) => ok(n === 1 ? detail.replace('class="first-chapter"', '') : detail));
  await assert.rejects(plugin.getDetail('/manga/sky-2/'), /目录不完整/);
  const {chapters} = await plugin.getDetail('/manga/sky-2/');
  assert.deepEqual(Array.from(chapters, c => [c.name, c.url]), [
    ['🔒 Special', 'https://akazascans.org/sky-chapter-1/?edition=B#nodelane-akazascans=sky-2'],
    ['Chapter 0 - Prologue', 'https://akazascans.org/sky-chapter-1/?edition=A#nodelane-akazascans=sky-2'],
  ]);
});

test('Akaza refuses a locked reader, a different work and inconsistent page slots', async () => {
  const reader = await fixture('akazascans-reader.html');
  const responses = [reader.replace('<body>', '<body><div class="lock-card"><p class="lock-status">Locked</p></div>'),
    reader.replace('/manga/sky-2/', '/manga/other/'), reader.replace('<img src="https://img.example.test/last">', '')];
  const {plugin, requests} = await mockPlugin('akazascans', (_, n) => ok(responses[n - 1]));
  const url = 'https://akazascans.org/sky-chapter-1/?edition=A';
  for (const error of [/已锁定/, /不属于所选作品/, /清单不一致/]) {
    await assert.rejects(plugin.getPageList(url + '#nodelane-akazascans=sky-2'), error);
  }
  assert.ok(requests.every(r => r.url === url));
});

test('Funbe uses weekday offsets, retains shared cards once, and rejects a missing column or a different episode', async () => {
  const columns = Array.from({length:8}, (_, day) => `<ul data-xday="${day}">
    <li class="section-item"><div class="section-item-title"><a href="/sky[별]?edition=B">Sky</a></div></li></ul>`);
  const reader = await fixture('funbe-reader.html');
  const {plugin, requests} = await mockPlugin('funbe', (_, n) =>
    ok(n === 1 ? columns.join('') : n === 2 ? columns.slice(1).join('') : reader));
  const result = await plugin.getPopular(2);
  assert.equal(result.list.length, 1);
  assert.equal(result.list[0].link, 'https://012.funbe.org/sky%5B%EB%B3%84%5D?edition=B');
  assert.equal(result.hasNextPage, false);
  assert.equal(new URL(requests[0].url).searchParams.get('xd').split(',')[0], '0:30:30');
  await assert.rejects(plugin.getLatestUpdates(2), /缺少更新栏/);
  await assert.rejects(plugin.getPageList('https://012.funbe.org/sky-1.html#funbe=12.99'), /所选作品/);
  assert.ok(!requests[2].url.includes('#'));
});

test('Comicaso rejects foreign chapter rows and a catalog truncated before the declared total', async () => {
  const detail = (slug, count) => `<html><head><link rel="canonical" href="/manga/sky"></head><body>
    <h1 class="detail-title">Sky</h1><h2 id="chapters-heading">Chapter <small>${count}</small></h2>
    <a class="detail-chapter-row" data-chapter-id="8" href="/read/${slug}/8"><strong>Extra</strong></a></body></html>`;
  const {plugin} = await mockPlugin('comicaso', (_, n) => ok(detail(n === 1 ? 'other' : 'sky', n === 2 ? 2 : 1)));
  const url = 'https://comicaso.co/manga/sky';
  await assert.rejects(plugin.getDetail(url), /章节归属/);
  await assert.rejects(plugin.getDetail(url), /总数/);
  assert.equal((await plugin.getDetail(url)).chapters[0].url, 'https://comicaso.co/read/sky/8');
});

test('Eris rejects an unknown image template and a hole in the page sequence', async () => {
  const reader = await fixture('erisscans-reader.html');
  const responses = [reader.replace('realUrl =', 'unknown ='), reader.replace('count="1"', 'count="2"')];
  const {plugin} = await mockPlugin('erisscans', (_, n) => ok(responses[n - 1]));
  const url = 'https://erisscans.com/chapter/sky-a/';
  await assert.rejects(plugin.getPageList(url), /图片地址模板/);
  await assert.rejects(plugin.getPageList(url), /页位/);
});

test('Diva retries a failed second directory page from the start and keeps locked and special chapters', async () => {
  const first = await fixture('divascans-detail-1.html'), second = await fixture('divascans-detail-2.html');
  const responses = [ok(first), {statusCode:429, body:''}, ok(first), ok(second)];
  const {plugin, requests} = await mockPlugin('divascans', (_, n) => responses[n - 1]);
  const url = 'https://divascans.org/series/comic/sky';
  await assert.rejects(plugin.getDetail(url), /限流/);
  const detail = await plugin.getDetail(url);
  assert.equal(detail.chapters[0].name, '🔒 Chapter 1.5 Special');
  assert.equal(detail.chapters[0].url, url + '/chapter/1.5');
  assert.deepEqual(requests.map(r => new URL(r.url).searchParams.get('page')), ['1','2','1','2']);
});

test('Diva refuses a locked reader, misbound chapter or partial image instead of returning a preview', async () => {
  const reader = await fixture('divascans-reader.html');
  const responses = [reader.replace('isUnlocked\\":true', 'isUnlocked\\":false'),
    reader.replace('number\\":1', 'number\\":9'), reader.replace('pageNumber\\":2', 'hasFragments\\":true,\\"pageNumber\\":2')];
  const {plugin} = await mockPlugin('divascans', (_, n) => ok(responses[n - 1]));
  const url = 'https://divascans.org/series/comic/sky/chapter/1';
  await assert.rejects(plugin.getPageList(url), /解锁/);
  await assert.rejects(plugin.getPageList(url), /所选章节/);
  await assert.rejects(plugin.getPageList(url), /分片图片/);
});
