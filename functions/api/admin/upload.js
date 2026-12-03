import { json } from '../../_lib/auth.js';

const TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const MAX = 1.5 * 1024 * 1024;

export async function onRequestPost({ request, env }) {
  let form;
  try { form = await request.formData(); } catch { return json({ error: 'Fichier manquant' }, 400); }
  const file = form.get('file');
  if (!file || typeof file === 'string') return json({ error: 'Fichier manquant' }, 400);
  const ext = TYPES[file.type];
  if (!ext) return json({ error: 'Format accepté : PNG, JPG, WEBP ou GIF.' }, 400);
  if (file.size > MAX) return json({ error: 'Image trop lourde (1,5 Mo maximum). Compresse-la avant de l\'envoyer.' }, 400);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const id = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('') + '.' + ext;
  await env.DB.prepare('INSERT INTO media (id, mime, data, name, size) VALUES (?1, ?2, ?3, ?4, ?5)')
    .bind(id, file.type, bytes, String(file.name || '').slice(0, 120), file.size).run();
  return json({ ok: true, url: `/media/${id}` });
}
