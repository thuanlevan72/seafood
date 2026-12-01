import { StorePage, storeMetadata } from '@/src/lib/store-page.server';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return storeMetadata(`/san-pham/${encodeURIComponent(slug)}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <StorePage pathname={`/san-pham/${encodeURIComponent(slug)}`} />;
}
