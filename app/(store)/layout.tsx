import App from '@/src/App';
import { loadProducts } from '@/src/lib/products.server';
import { connection } from 'next/server';

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const products = await loadProducts();
  const analyticsId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ||
    process.env.GA4_MEASUREMENT_ID || process.env.VITE_GA4_MEASUREMENT_ID;

  return (
    <>
      <App initialProducts={products} analyticsId={analyticsId} />
      {children}
    </>
  );
}
