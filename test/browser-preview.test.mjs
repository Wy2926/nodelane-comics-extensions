import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import {parseHTML} from 'linkedom';
import {loadPlugin} from '../scripts/runtime.mjs';
import {cases, rejected, fixtureHtml} from './fixtures/browser-preview.mjs';

const catalog = JSON.parse(await readFile(new URL('../.build/index.json', import.meta.url), 'utf8'));
const sources = catalog.filter(e => e.nodelane.capabilities.includes('browser.manga-preview.v1'));
assert.deepEqual(new Set(sources.map(e => e.nodelane.slug)), new Set(cases.map(c => c[0])), '预览能力与逐站样本须一致');
let appMethods;
if (process.argv.includes('--quickjs')) {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  appMethods = JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// 网页只收到提取出的方法和真实命中的链接，不注入 QuickJS 闭包或网络接口。
function preview(method, html, page, selector) {
  const {document} = parseHTML(html);
  Object.defineProperties(document, {URL:{value:page}, baseURI:{value:page}});
  const anchor = selector ? document.querySelector(selector) : null;
  if (selector) assert.ok(anchor, selector);
  const url = anchor ? new URL(anchor.getAttribute('href'), page).href : page;
  return vm.runInNewContext(`({${method}}).browserMangaPreview({document,url,anchor})`,
    {document, url, anchor, URL, TextDecoder, atob, btoa});
}

for (const {baseUrl, nodelane:{slug}} of sources) {
  test(`${slug}: document or pressed link maps to the source's work identity`, async () => {
    const plugin = appMethods ? null : await loadPlugin(slug, class {});
    const method = appMethods ? appMethods[slug] : plugin.browserMangaPreview;
    const samples = cases.filter(c => c[0] === slug);
    for (const [, path, work, name, input, selector, fields] of samples) {
      const hit = preview(method, await fixtureHtml(input), baseUrl + path, selector);
      for (const [key, value] of Object.entries({link:baseUrl + work, name, ...fields})) {
        assert.equal(hit?.[key], value, `${path} ${key}`);
      }
    }
    for (const [, path, input, selector] of rejected.filter(c => c[0] === slug)) {
      assert.equal(preview(method, await fixtureHtml(input), baseUrl + path, selector), null, path);
    }
    const work = samples[0][2];
    assert.equal(preview(method, '<h1>Checking your browser</h1>', baseUrl + work), null);
    if (plugin?.resolveBrowserManga) {
      assert.equal(await plugin.resolveBrowserManga(baseUrl + '/account'), null);
      assert.equal(await plugin.resolveBrowserManga('https://other.example.test' + work), null);
    }
  });
}
