import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { loadProducts } from './products.server';
import { buildPageSeoMeta } from './seo-meta';
import { buildPageJsonLd } from './structured-data';
import { siteOrigin } from './site.server';

export async function storeMetadata(pathname: string): Promise<Metadata> {
  const [products, origin] = await Promise.all([loadProducts(), siteOrigin()]);
  const meta = buildPageSeoMeta(products, pathname);
  const image = new URL(meta.ogImage, origin);
  const url = new URL(meta.canonicalPath, origin);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    robots: meta.robots,
    openGraph: {
      type: meta.ogType === 'article' ? 'article' : 'website',
      title: meta.title,
      description: meta.description,
      url,
      locale: 'vi_VN',
      images: [{ url: image, alt: meta.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [{ url: image, alt: meta.ogImageAlt }],
    },
  };
}

export async function StorePage({ pathname }: { pathname: string }) {
  const [products, origin] = await Promise.all([loadProducts(), siteOrigin()]);
  if (buildPageSeoMeta(products, pathname).robots.startsWith('noindex')) notFound();
  const json = buildPageJsonLd(products, pathname, origin).replace(/</g, '\\u003c');
  return <script id="schema-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
