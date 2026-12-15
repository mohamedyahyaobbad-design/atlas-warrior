// Sert les images envoyées depuis le back-office (stockées dans KV).
export async function onRequestGet({ params, env }) {
  const id = String(params.id || '');
  if (!/^[0-9a-f]{24}\.(png|jpg|webp|gif)$/.test(id)) return new Response('Introuvable', { status: 404 });
  const { value, metadata } = await env.MEDIA.getWithMetadata(id, { type: 'stream' });
  if (!value) return new Response('Introuvable', { status: 404 });
  return new Response(value, {
    headers: {
      'Content-Type': metadata?.mime || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
