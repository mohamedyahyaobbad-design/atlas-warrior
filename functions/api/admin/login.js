import { hashPassword, safeEqual, createSession, json } from '../../_lib/auth.js';

const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;

export async function onRequestPost({ request, env }) {
  const ip = request.headers.get('CF-Connecting-IP') || 'inconnue';
  const now = Date.now();

  await env.DB.prepare('DELETE FROM login_attempts WHERE ts < ?1').bind(now - WINDOW_MS).run();
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ?1').bind(ip).first();
  if (n >= MAX_ATTEMPTS) {
    return json({ error: 'Trop de tentatives. Réessaie dans 15 minutes.' }, 429);
  }

  let body;
  try { body = await request.json(); } catch { body = {}; }
  const username = String(body.username || '').trim().slice(0, 60);
  const password = String(body.password || '').slice(0, 200);

  const user = username
    ? await env.DB.prepare('SELECT username, salt, pass_hash, iterations FROM admin_users WHERE username = ?1').bind(username).first()
    : null;

  let ok = false;
  if (user) {
    const hash = await hashPassword(password, user.salt, user.iterations);
    ok = safeEqual(hash, user.pass_hash);
  }

  if (!ok) {
    await env.DB.prepare('INSERT INTO login_attempts (ip, ts) VALUES (?1, ?2)').bind(ip, now).run();
    return json({ error: 'Identifiant ou mot de passe incorrect.' }, 401);
  }

  await env.DB.prepare('DELETE FROM login_attempts WHERE ip = ?1').bind(ip).run();
  const cookie = await createSession(env, user.username);
  return json({ ok: true, user: user.username }, 200, { 'Set-Cookie': cookie });
}
