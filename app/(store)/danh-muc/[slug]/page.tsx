import { StorePage, storeMetadata } from '@/src/lib/store-page.server';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return storeMetadata(`/danh-muc/${encodeURIComponent(slug)}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <StorePage pathname={`/danh-muc/${encodeURIComponent(slug)}`} />;
}
