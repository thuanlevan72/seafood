import { headers } from 'next/headers';

export async function siteOrigin() {
  if (process.env.APP_URL) return new URL(process.env.APP_URL).origin;
  const requestHeaders = await headers();
  const host = requestHeaders.get('host');
  if (!host) return 'https://yenhaiseafood.vercel.app';
  const protocol = requestHeaders.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  return new URL(`${protocol}://${host}`).origin;
}
