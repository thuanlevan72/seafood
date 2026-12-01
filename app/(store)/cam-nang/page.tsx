import { StorePage, storeMetadata } from '@/src/lib/store-page.server';

export const generateMetadata = () => storeMetadata('/cam-nang');

export default function Page() {
  return <StorePage pathname="/cam-nang" />;
}
