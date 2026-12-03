// Protège l'API du back-office : session obligatoire (sauf connexion) et en-tête anti-CSRF sur les POST.
import { getUser, json } from '../../_lib/auth.js';

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (request.method === 'POST' && request.headers.get('X-AW-Admin') !== '1') {
    return json({ error: 'Requête refusée' }, 403);
  }
  if (url.pathname === '/api/admin/login') return context.next();
  const user = await getUser(request, env);
  if (!user) return json({ error: 'Non connecté' }, 401);
  context.data.user = user;
  return context.next();
}
