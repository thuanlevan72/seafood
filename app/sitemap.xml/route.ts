import { loadProducts } from '@/src/lib/products.server';
import { buildSitemapXml } from '@/src/lib/seo-meta';
import { siteOrigin } from '@/src/lib/site.server';

export async function GET() {
  const [products, origin] = await Promise.all([loadProducts(), siteOrigin()]);
  return new Response(buildSitemapXml(products, origin), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
