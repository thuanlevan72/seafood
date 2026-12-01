import { siteOrigin } from '@/src/lib/site.server';

export async function GET() {
  const origin = await siteOrigin();
  return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
