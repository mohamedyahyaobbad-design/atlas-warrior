// Sert les images envoyées depuis le back-office.
export async function onRequestGet({ params, env }) {
  const id = String(params.id || '');
  if (!/^[0-9a-f]{24}\.(png|jpg|webp|gif)$/.test(id)) return new Response('Introuvable', { status: 404 });
  const row = await env.DB.prepare('SELECT mime, data FROM media WHERE id = ?1').bind(id).first();
  if (!row) return new Response('Introuvable', { status: 404 });
  const body = row.data instanceof ArrayBuffer ? row.data : new Uint8Array(row.data);
  return new Response(body, {
    headers: {
      'Content-Type': row.mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
