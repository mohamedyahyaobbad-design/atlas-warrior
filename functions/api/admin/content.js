import { json } from '../../_lib/auth.js';
import { SCHEMA, DEFAULTS, loadContent, sanitizeContent } from '../../_lib/content.js';

export async function onRequestGet({ env, data }) {
  const content = await loadContent(env);
  const row = await env.DB.prepare('SELECT updated_at, updated_by FROM site_content WHERE id = 1').first();
  return json({ user: data.user, schema: SCHEMA, defaults: DEFAULTS, content, updated: row || null });
}

export async function onRequestPost({ request, env, data }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Données invalides' }, 400); }
  const clean = sanitizeContent(body.content);
  await env.DB.prepare(
    `INSERT INTO site_content (id, data, updated_at, updated_by) VALUES (1, ?1, datetime('now'), ?2)
     ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, updated_by = excluded.updated_by`
  ).bind(JSON.stringify(clean), data.user).run();
  return json({ ok: true, content: clean });
}
