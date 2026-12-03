import { json } from '../../_lib/auth.js';
import { getTable } from '../../_lib/tables.js';

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Données invalides' }, 400); }
  const def = getTable(body.type);
  const id = Number(body.id);
  if (!def || !Number.isInteger(id)) return json({ error: 'Données invalides' }, 400);
  await env.DB.prepare(`DELETE FROM ${def.table} WHERE id = ?1`).bind(id).run();
  return json({ ok: true });
}
