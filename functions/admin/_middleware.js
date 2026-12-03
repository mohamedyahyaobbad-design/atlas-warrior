// Protège toutes les pages /admin/* sauf la page de connexion.
import { getUser } from '../_lib/auth.js';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname.startsWith('/admin/login') || url.pathname.startsWith('/admin/assets/')) {
    return context.next();
  }
  const user = await getUser(context.request, context.env);
  if (!user) return Response.redirect(new URL('/admin/login', url).toString(), 302);
  const response = await context.next();
  const res = new Response(response.body, response);
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}
