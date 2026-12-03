import test from 'node:test';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {mkdtemp, cp, readFile, writeFile, rm} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {preparePages} from '../scripts/pages.mjs';
import {root, build, publish, json, validateManifest, validateRepository, digest} from '../scripts/catalog.mjs';
import {rollback} from '../scripts/rollback.mjs';
async function fixture(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'nodelane-catalog-'));
  t.after(() => rm(dir, {recursive:true, force:true}));
  for (const f of ['src', 'shared', 'repository.json', 'LICENSE', 'THIRD_PARTY.md']) await cp(path.join(root,f), path.join(dir,f), {recursive:true});
  return dir;
}

test('Comix upgrades the same ID using the exact upstream APK and preserves its license through archive/recovery', async t => {
  const directory = await fixture(t);
  // The native runtime remains supported for archived 0.3.0; current Comix is JS.
  await cp(path.join(root, 'repo/sources/comix/0.3.0'), path.join(directory, 'src/comix'), {recursive:true});
  const built = await build({directory});
  const native = built.artifacts.find(a => a.entry.id === 86001001);
  assert.equal(native.entry.version, '0.3.0');
  assert.equal(native.entry.sourceCodeLanguage, 2);
  assert.equal(native.entry.sourceCodeUrl, 'packages/comix/0.3.0.apk');
  assert.equal(digest(native.bytes), 'b9cf685a5f7724b0ec50e65fac5ca83bd2a4a94b6ee97c1febfbdfd1ebdbdc70');
  assert.deepEqual(native.bytes, await readFile(path.join(directory, 'src/comix/extension.apk')));
  assert.deepEqual(native.entry.nodelane.requires, []);
  assert.deepEqual(JSON.parse(native.entry.additionalParams), {mihonSourceId:'7537715367149829912'});
  assert.equal(native.entry.nodelane.license, 'Apache-2.0');
  await publish(built, {directory});
  await publish(built, {directory, channel: 'stable'});
  const archive = path.join(directory, 'repo/sources/comix/0.3.0');
  assert.match(await readFile(path.join(archive, 'LICENSE'), 'utf8'), /Apache License/);
  const restored = spawnSync(process.execPath, [path.join(archive, 'rebuild.mjs')], {encoding:'utf8'});
  assert.equal(restored.status, 0, restored.stderr);
  assert.deepEqual(await readFile(path.join(archive, 'plugin.apk')), native.bytes);
  await preparePages({directory});
  const next = await rollback('comix', '0.3.0', '0.3.1', 'testing', directory);
  const entry = next.find(e => e.id === 86001001);
  assert.deepEqual(next.filter(e => e.id !== 86001001), built.entries.filter(e => e.id !== 86001001));
  assert.equal(entry.nodelane.sha256, native.entry.nodelane.sha256);
  assert.equal(entry.sourceCodeLanguage, 2);
  assert.equal((await json(path.join(directory, 'repo/stable/index.json'))).find(e => e.id === 86001001).version, '0.3.0');
  await writeFile(path.join(directory, 'src/comix/extension.apk'), 'damaged');
  await assert.rejects(build({directory}), /上游摘要/);
});

test('JM upgrades JS to the original APK without replacing the ID or GPL archive', async t => {
  const directory = await fixture(t), source = path.join(directory, 'src/jinmantiantang');
  const oldSource = path.join(root, 'repo/sources/jinmantiantang/0.1.0');
  await cp(oldSource, source, {recursive:true});
  await publish(await build({directory}), {directory});
  const archive = path.join(directory, 'repo/sources/jinmantiantang/0.1.0');
  const oldCode = await readFile(path.join(archive, 'extension.js'));
  const oldLicense = await readFile(path.join(archive, 'LICENSE'));
  await cp(path.join(root, 'src/jinmantiantang'), source, {recursive:true});
  const manifest = path.join(source, 'manifest.json');
  await writeFile(manifest, JSON.stringify({...await json(manifest), enabled:true}));
  const built = await build({directory}), native = built.artifacts.find(a => a.entry.id === 86001014);
  assert.equal(native.entry.version, '0.2.0');
  assert.equal(native.entry.sourceCodeLanguage, 2);
  assert.equal(native.entry.sourceCodeUrl, 'packages/jinmantiantang/0.2.0.apk');
  assert.deepEqual(JSON.parse(native.entry.additionalParams), {mihonSourceId:'6286738698187452081'});
  assert.deepEqual(native.entry.nodelane.requires, []);
  assert.equal(native.entry.nodelane.sha256, 'd3678778088c3e126f7ceef1d47de1c175b2a7df60260dd725adbbfb22a5fac9');
  assert.deepEqual(native.bytes, await readFile(path.join(source, 'extension.apk')));
  await publish(built, {directory}); await publish(built, {directory});
  assert.deepEqual(await readFile(path.join(archive, 'extension.js')), oldCode);
  assert.deepEqual(await readFile(path.join(archive, 'LICENSE')), oldLicense);
  assert.equal(native.entry.nodelane.license, 'Apache-2.0');
  assert.deepEqual(await readFile(path.join(directory, 'repo/sources/jinmantiantang/0.2.0/LICENSE')),
    await readFile(path.join(root, 'src/jinmantiantang/LICENSE')));
  assert.equal((await json(path.join(directory, 'repo/index.json'))).find(e => e.id === 86001014).version, '0.2.0');
  await publish(built, {directory, channel:'stable'});
  await preparePages({directory});
});

test('native packages require a fixed source identity and unchanged artifact', async () => {
  const repo = await json(path.join(root, 'repository.json'));
  const m = await json(path.join(root, 'repo/sources/comix/0.3.0/manifest.json'));
  for (const change of [
    {files:['../extension.apk']}, {files:['extension.js']}, {entryClass:'Wrapper'},
    {license:'GPL-3.0-only'}, {upstream:{...m.upstream, sha256:'unverified'}},
    {additionalParams:'{}'}, {additionalParams:JSON.stringify({mihonSourceId:123})},
  ]) assert.throws(() => validateManifest({...m, ...change}, 'comix', repo));
});

test('a WEBTOON language package can be restored without the main source directory', async t => {
  const directory = await fixture(t);
  const slug = 'webtoons-zh-hant', file = path.join(directory, 'src', slug, 'manifest.json');
  const manifest = await json(file);
  await writeFile(file, JSON.stringify({...manifest, enabled:true}));
  const built = await build({directory});
  await publish(built, {directory});
  const source = built.entries.find(e => e.nodelane.slug === slug);
  await rm(path.join(directory, 'src/webtoons'), {recursive:true});
  const recovered = await rollback(slug, source.version, '1.0.0', 'testing', directory);
  const entry = recovered.find(e => e.id === source.id);
  assert.equal(entry.lang, 'zh-Hant');
  assert.equal(entry.sourceCodeUrl, 'packages/webtoons-zh-hant/1.0.0.js');
});

test('build is deterministic, relative, and independent from App or sibling repositories', async t => {
  const directory = await fixture(t);
  const a = await build({directory}), b = await build({directory});
  assert.deepEqual(a.entries, b.entries);
  const entry = a.entries.find(e=>e.id===86001002);
  assert.match(entry.sourceCodeUrl, /^packages\/s2read\/[\d.]+\.js$/);
  assert.equal(entry.nodelane.size, a.artifacts.find(a=>a.entry.id===entry.id).bytes.length);
  const comix = a.entries.find(e => e.id === 86001001);
  assert.equal(comix.sourceCodeLanguage, 1);
  assert.equal(comix.sourceCodeUrl, `packages/comix/${comix.version}.js`);
  assert.equal(comix.additionalParams, undefined);
  assert.equal(comix.nodelane.license, 'GPL-3.0-only');
  assert.deepEqual(comix.nodelane.requires, ['image.tile-shuffle.v1']);
});
test('unaccepted sources are testable locally but stay out of release catalogs', async t => {
  const directory = await fixture(t);
  const file = path.join(directory,'src/s2read/manifest.json');
  await writeFile(file, JSON.stringify({...await json(file), enabled:false}));
  const local = await build({directory, includeDisabled:true});
  assert.ok(local.entries.some(e => e.nodelane.slug === 's2read'));
  const release = await build({directory});
  assert.ok(!release.entries.some(e => e.nodelane.slug === 's2read'));
  await publish(release, {directory});
  assert.ok(!(await json(path.join(directory,'repo/index.json'))).some(e => e.nodelane.slug === 's2read'));
});
test('a shared JS port can be restored without the original shared directory', async t => {
  const directory=await fixture(t), slug='feelweb';
  const built=await build({directory}), port=built.artifacts.find(a=>a.manifest.slug===slug);
  await publish(built,{directory});
  await rm(path.join(directory,'shared'),{recursive:true});
  const archive=path.join(directory,'repo/sources',slug,port.manifest.version);
  const restored=spawnSync(process.execPath,[path.join(archive,'rebuild.mjs')],{encoding:'utf8'});
  assert.equal(restored.status,0,restored.stderr);
  assert.deepEqual(await readFile(path.join(archive,'plugin.js')),port.bytes);
  assert.match(port.bytes.toString(),/Apache License/);
  const recovered=await rollback(slug,port.manifest.version,'1.0.0','testing',directory);
  assert.equal(recovered.find(e=>e.id===port.manifest.id).sourceCodeLanguage,1);
});
test('invalid ID, version, paths and host capabilities fail before publication', async () => {
  const repo = await json(path.join(root,'repository.json'));
  const m = await json(path.join(root,'src/s2read/manifest.json'));
  assert.throws(() => validateRepository({...repo, sourceIds:{...repo.sourceIds, collision:m.id}}), /重复/);
  for (const change of [{id:1}, {version:'main'}, {files:['../escape.js']}, {requestHosts:['*']}, {requires:['unknown']},
    {isNsfw:'true'}, ...[{schema:2}, {schema:1,regions:['en']}, {schema:1,formats:['page','page']},
      {schema:1,creations:'original'}, {schema:1,pricing:'subscription'}, {schema:1,tags:['manga']}].map(catalogMetadata=>({catalogMetadata}))])
    assert.throws(() => validateManifest({...m,...change}, 's2read', repo));
});
test('card facts update without replacing code, immutable archives or the other channel', async t => {
  const directory = await fixture(t), before = await build({directory});
  await publish(before,{directory}); await publish(before,{directory,channel:'stable'});
  const first=before.artifacts.find(a=>a.entry.id===86001002), archive=path.join(directory,'repo/sources/s2read',first.entry.version);
  const snapshot=await readFile(path.join(archive,'manifest.json'),'utf8');
  const catalogMetadata={schema:1,regions:['jp','kr'],formats:['page','vertical'],creations:['original','adaptation'],pricing:'partial'};
  await writeFile(path.join(directory,'src/s2read/manifest.json'),JSON.stringify({...first.manifest,catalogMetadata,isNsfw:!first.manifest.isNsfw}));
  const updated=await build({directory});
  assert.equal(updated.entries.find(e=>e.id===86001002).nodelane.sha256,first.entry.nodelane.sha256);
  await publish(updated,{directory}); await publish(updated,{directory});
  assert.deepEqual((await json(path.join(directory,'repo/testing/index.json'))).find(e=>e.id===86001002).catalogMetadata,catalogMetadata);
  assert.deepEqual((await json(path.join(directory,'repo/stable/index.json'))).find(e=>e.id===86001002),{...first.entry,sourceCodeUrl:'../'+first.entry.sourceCodeUrl});
  assert.equal(await readFile(path.join(archive,'manifest.json'),'utf8'),snapshot);
  await preparePages({directory});
  await writeFile(path.join(directory,'src/s2read/manifest.json'),JSON.stringify({...first.manifest,requestHosts:[...first.manifest.requestHosts,'foreign.test']}));
  await assert.rejects(publish(await build({directory}),{directory}),/同版本元数据/);
  assert.deepEqual((await json(path.join(directory,'repo/testing/index.json'))).find(e=>e.id===86001002).catalogMetadata,catalogMetadata);
});
test('publish is repeatable; overwritten or downgraded packages cannot change the active index', async t => {
  const directory = await fixture(t);
  const built = await build({directory});
  await publish(built,{directory}); await publish(built,{directory});
  const index = path.join(directory,'repo/index.json'), before = await readFile(index,'utf8');
  assert.match((await json(index))[0].sourceCodeUrl,/^packages\//);
  const mfile = path.join(directory,'src/s2read/manifest.json'), m = await json(mfile);
  const file = path.join(directory,'src/s2read/extension.js');
  await writeFile(file, await readFile(file,'utf8')+'\n// mutation');
  await assert.rejects(publish(await build({directory}),{directory}), /同版本/);
  assert.equal(await readFile(index,'utf8'), before);
  await writeFile(mfile,JSON.stringify({...m,version:'0.0.1'}));
  await assert.rejects(publish(await build({directory}),{directory}), /降版/);
  assert.equal(await readFile(index,'utf8'), before);
});
test('stable is independent; recovery republishes archived source with a newer version', async t => {
  const directory = await fixture(t);
  const built = await build({directory}); const version = built.entries.find(e=>e.id===86001002).version;
  await publish(built,{directory}); await publish(built,{directory,channel:'stable'});
  const source = path.join(directory,'src/s2read/extension.js'), before = await readFile(source,'utf8');
  const restored = await rollback('s2read',version,'9.0.0','testing',directory);
  assert.equal(restored.find(e=>e.id===86001002).version,'9.0.0');
  assert.equal((await json(path.join(directory,'repo/stable/index.json'))).find(e=>e.id===86001002).version,version);
  assert.equal(await readFile(source,'utf8'),before);
  await assert.rejects(rollback('s2read',version,version,'testing',directory),/高于/);
  const registry = await json(path.join(directory,'repository.json'));
  registry.sourceIds.s2read = Math.max(...Object.values(registry.sourceIds)) + 1;
  await writeFile(path.join(directory,'repository.json'),JSON.stringify(registry));
  await assert.rejects(build({directory}),/永久 ID/);
});
test('shared provenance updates preserve old archives and accompany newly published versions', async t => {
  const directory = await fixture(t), built = await build({directory});
  await publish(built, {directory});
  const entry = built.entries.find(e=>e.id===86001002), archive = path.join(directory, 'repo/sources/s2read', entry.version, 'THIRD_PARTY.md');
  const original = await readFile(archive, 'utf8'), updated = original + '\nNew source provenance.\n';
  await writeFile(path.join(directory, 'THIRD_PARTY.md'), updated);
  await publish(built, {directory});
  assert.equal(await readFile(archive, 'utf8'), original);
  assert.equal(await readFile(path.join(directory, 'repo/THIRD_PARTY.md'), 'utf8'), updated);
  const manifest = path.join(directory, 'src/s2read/manifest.json');
  await writeFile(manifest, JSON.stringify({...await json(manifest), version:'9.0.1'}));
  await publish(await build({directory}), {directory});
  assert.equal(await readFile(path.join(directory, 'repo/sources/s2read/9.0.1/THIRD_PARTY.md'), 'utf8'), updated);
  assert.equal(await readFile(archive, 'utf8'), original);
});

test('Pages preserves plain channel catalogs and archives; damaged packages cannot replace valid output', async t => {
  const directory = await fixture(t), built = await build({directory});
  await publish(built, {directory});
  await publish(built, {directory, channel: 'stable'});
  const scripts = path.join(directory, 'release scripts');
  await cp(path.join(root, 'scripts'), scripts, {recursive:true});
  const result = spawnSync(process.execPath, [path.join(scripts, 'pages.mjs')], {encoding:'utf8'});
  assert.equal(result.status, 0, result.stderr);
  const out = path.join(directory, '.pages');
  for (const channel of ['stable', 'testing']) {
    for (const name of ['index.json', 'repo.json']) {
      assert.deepEqual(await json(path.join(out, channel, name)), await json(path.join(directory, 'repo', channel, name)));
    }
  }
  const entry = built.entries.find(e=>e.id===86001002);
  assert.deepEqual(await readFile(path.join(out, entry.sourceCodeUrl)), await readFile(path.join(directory, 'repo', entry.sourceCodeUrl)));
  assert.deepEqual(await readFile(path.join(out, 'sources', entry.nodelane.slug, entry.version, 'LICENSE')), await readFile(path.join(directory, 'LICENSE')));
  const file = path.join(out, 'stable/index.json'), first = await readFile(file);
  await preparePages({directory});
  assert.deepEqual(await readFile(file), first);
  await writeFile(path.join(directory, 'repo', entry.sourceCodeUrl), 'corrupt');
  await assert.rejects(preparePages({directory}), /摘要/);
  assert.deepEqual(await readFile(file), first);
});
