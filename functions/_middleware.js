// Injecte le contenu modifiable (back-office) dans les pages publiques du site.
import { loadContent, LISTS, esc, safeUrl } from './_lib/content.js';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const response = await context.next();
  const type = response.headers.get('Content-Type') || '';
  if (!type.includes('text/html') || url.pathname.startsWith('/admin') || url.pathname.startsWith('/api')) {
    return response;
  }

  const c = await loadContent(context.env);
  const text = (el, key) => el.setInnerContent(String(c[key] ?? ''));

  const rewritten = new HTMLRewriter()
    .on('[data-cms]', { element: (el) => text(el, el.getAttribute('data-cms')) })
    .on('[data-cms-href]', { element: (el) => {
      const v = safeUrl(c[el.getAttribute('data-cms-href')]);
      if (v) el.setAttribute('href', v);
    } })
    .on('[data-cms-src]', { element: (el) => {
      const v = c[el.getAttribute('data-cms-src')];
      if (v) el.setAttribute('src', v);
    } })
    .on('[data-cms-bg]', { element: (el) => {
      const v = c[el.getAttribute('data-cms-bg')];
      if (v && /^\/(media|assets)\/[\w./-]+$/.test(v)) el.setAttribute('style', `--hero-bg: url('${v}')`);
    } })
    .on('[data-cms-content]', { element: (el) => el.setAttribute('content', String(c[el.getAttribute('data-cms-content')] ?? '')) })
    .on('[data-cms-hide-if-empty]', { element: (el) => { if (!c[el.getAttribute('data-cms-hide-if-empty')]) el.remove(); } })
    .on('[data-cms-img]', { element: (el) => {
      const v = c[el.getAttribute('data-cms-img')];
      if (v) {
        el.setAttribute('class', (el.getAttribute('class') || '').replace('placeholder', '').trim() + ' has-image');
        el.setInnerContent(`<img src="${esc(v)}" alt="${esc(el.getAttribute('data-cms-alt') || '')}" loading="lazy">`, { html: true });
      }
    } })
    .on('[data-cms-list]', { element: (el) => {
      const render = LISTS[el.getAttribute('data-cms-list')];
      if (render) el.setInnerContent(render(c), { html: true });
    } })
    .on('[data-cms-closed]', { element: (el) => {
      if (!c.inscriptions_ouvertes) {
        el.setInnerContent(`<div class="alert closed">${esc(c.inscriptions_fermees_message)}</div>`, { html: true });
      }
    } })
    .transform(response);

  const res = new Response(rewritten.body, rewritten);
  res.headers.set('Cache-Control', 'no-cache');
  return res;
}
