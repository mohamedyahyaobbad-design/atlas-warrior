// Export CSV (séparateur ; et BOM UTF-8 pour une ouverture correcte dans Excel).
import { getTable } from '../../_lib/tables.js';

function cell(v) {
  let s = v === null || v === undefined ? '' : String(v);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // évite l'injection de formules dans Excel
  return '"' + s.replace(/"/g, '""') + '"';
}

export async function onRequestGet({ request, env }) {
  const type = new URL(request.url).searchParams.get('type') || 'inscriptions';
  const def = getTable(type);
  if (!def) return new Response('Type inconnu', { status: 400 });

  const cols = def.columns.map(([c]) => c);
  const { results } = await env.DB.prepare(`SELECT ${cols.join(', ')} FROM ${def.table} ORDER BY id`).all();
  const lines = [def.columns.map(([, label]) => cell(label)).join(';')];
  for (const row of results) lines.push(cols.map((c) => cell(row[c])).join(';'));

  const date = new Date().toISOString().slice(0, 10);
  return new Response('﻿' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="atlas-warrior-${type}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
