import { StorePage, storeMetadata } from '@/src/lib/store-page.server';

export const generateMetadata = () => storeMetadata('/');

export default function Page() {
  return <StorePage pathname="/" />;
}
