import { destroySession, json } from '../../_lib/auth.js';

export async function onRequestPost({ request, env }) {
  const cookie = await destroySession(request, env);
  return json({ ok: true }, 200, { 'Set-Cookie': cookie });
}
