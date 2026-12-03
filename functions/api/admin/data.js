import { json } from '../../_lib/auth.js';
import { TABLES, getTable } from '../../_lib/tables.js';

export async function onRequestGet({ request, env, data }) {
  const type = new URL(request.url).searchParams.get('type') || 'inscriptions';
  const def = getTable(type);
  if (!def) return json({ error: 'Type inconnu' }, 400);

  const cols = def.columns.map(([c]) => c).join(', ');
  const { results } = await env.DB.prepare(`SELECT ${cols} FROM ${def.table} ORDER BY id DESC`).all();

  const counts = {};
  for (const [name, d] of Object.entries(TABLES)) {
    const row = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${d.table}`).first();
    counts[name] = row.n;
  }

  return json({ user: data.user, type, columns: def.columns, statuts: def.statuts, rows: results, counts });
}
