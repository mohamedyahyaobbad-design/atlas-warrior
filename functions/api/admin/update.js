import { json } from '../../_lib/auth.js';
import { getTable } from '../../_lib/tables.js';

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Données invalides' }, 400); }
  const def = getTable(body.type);
  const id = Number(body.id);
  if (!def || !Number.isInteger(id)) return json({ error: 'Données invalides' }, 400);

  if (body.statut !== undefined) {
    if (!def.statuts.includes(body.statut)) return json({ error: 'Statut invalide' }, 400);
    await env.DB.prepare(`UPDATE ${def.table} SET statut = ?1 WHERE id = ?2`).bind(body.statut, id).run();
  }
  if (body.note !== undefined) {
    await env.DB.prepare(`UPDATE ${def.table} SET note = ?1 WHERE id = ?2`).bind(String(body.note).slice(0, 2000), id).run();
  }
  return json({ ok: true });
}
