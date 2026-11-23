import type { Metadata, Viewport } from 'next';
import { Open_Sans } from 'next/font/google';
import './globals.css';

// The logo wordmark is a light, slightly condensed humanist sans; Open Sans (the original site's font)
// with its width axis matches it, so it is the only family on the site.
const sans = Open_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-logo', display: 'swap' });

export const metadata: Metadata = {
  title: 'The Lewis Foundation of Classical Ballet | Ballet academy, Bangalore',
  description: "India's premier ballet institute, affiliated to ISTD London since 2006. Classical Ballet, Jazz, Stretch & Beyond, BarreFIT and Yoga in Bangalore.",
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
