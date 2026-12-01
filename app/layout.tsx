import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';

const beVietnamPro = localFont({
  src: [
    { path: './fonts/Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './fonts/Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  icons: { icon: ['/favicon.ico', { url: '/favicon.svg', type: 'image/svg+xml' }] },
  verification: {
    google: process.env.GSC_VERIFICATION || process.env.VITE_GSC_VERIFICATION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ||
    process.env.GA4_MEASUREMENT_ID || process.env.VITE_GA4_MEASUREMENT_ID;
  const analytics = id && /^G-[A-Z0-9]+$/i.test(id) ? JSON.stringify(id) : null;

  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body>
        {children}
        {analytics && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
            <Script id="analytics-init">{`
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){ window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', ${analytics});
            `}</Script>
          </>
        )}
      </body>
    </html>
  );
}
