import {readFile,writeFile} from 'node:fs/promises';
const m=JSON.parse(await readFile(new URL('manifest.json',import.meta.url),'utf8'));
const parts=await Promise.all(m.files.map(f=>readFile(new URL(f,import.meta.url),'utf8')));
const code="// SPDX-License-Identifier: GPL-3.0-only\n// NodeLane readcomicsonline; corresponding source: sources/readcomicsonline/0.2.0/\n"+'const DefaultExtension = (() => {\n'+(function joinScripts(files, parts) {
  if (!files.includes('browser-dom.js')) return parts.join('\n');
  // 宿主只取方法源码。构建时内联 DOM 工具，使可见页不需要 QuickJS 闭包或动态下载。
  const helpers = ['browser-dom.js', 'flight-data.js'].filter(name => files.includes(name));
  let code = parts.filter((_, index) => !helpers.includes(files[index])).join('\n');
  for (const name of helpers) {
    const marker = '/* inline ' + name + ' */';
    if (!code.includes(marker)) throw Error('浏览器摘要缺少内联入口：' + name);
    code = code.replaceAll(marker, () => parts[files.indexOf(name)].toString().trim());
  }
  return code;
})(m.files,parts)+'\nreturn '+m.entryClass+';\n})();\n';
await writeFile(new URL('plugin.js',import.meta.url),code);
