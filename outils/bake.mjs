// Réécrit le HTML statique de secours avec les valeurs par défaut (même logique que le middleware).
import fs from 'fs';
const { DEFAULTS: c, LISTS, esc, safeUrl } = await import('../functions/_lib/content.js');
function closeIndex(html, tag, from) {
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g'); re.lastIndex = from; let depth = 1, m;
  while ((m = re.exec(html))) { depth += m[1] ? -1 : 1; if (!depth) return m.index; }
  throw new Error('unbalanced ' + tag);
}
function replaceInner(html, attrRe, fn) {
  let out = html, re = new RegExp(`<(\\w+)([^>]*?)${attrRe}([^>]*)>`, 'g'), m, pos = 0;
  while ((m = re.exec(out))) {
    const tag = m[1], start = m.index + m[0].length;
    if (/^(meta|img|link|input)$/.test(tag)) continue;
    const end = closeIndex(out, tag, start);
    const inner = fn(m);
    if (inner === null) continue;
    out = out.slice(0, start) + inner + out.slice(end);
    re.lastIndex = start + inner.length;
  }
  return out;
}
for (const file of process.argv.slice(2)) {
  let h = fs.readFileSync(file, 'utf8');
  h = replaceInner(h, 'data-cms-list="(\\w+)"', (m) => LISTS[m[0].match(/data-cms-list="(\w+)"/)[1]](c));
  h = replaceInner(h, 'data-cms="(\\w+)"', (m) => esc(c[m[0].match(/data-cms="(\w+)"/)[1]] ?? ''));
  h = h.replace(/(<[^>]*data-cms-content="(\w+)"[^>]*\bcontent=")[^"]*(")/g, (_, a, k, b) => a + esc(c[k]) + b);
  h = h.replace(/(<[^>]*\bcontent=")[^"]*("[^>]*data-cms-content="(\w+)")/g, (_, a, b, k) => a + esc(c[k]) + b);
  h = h.replace(/(<[^>]*data-cms-href="(\w+)"[^>]*\bhref=")[^"]*(")/g, (_, a, k, b) => a + esc(safeUrl(c[k])) + b);
  fs.writeFileSync(file, h);
}
