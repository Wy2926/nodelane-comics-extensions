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
