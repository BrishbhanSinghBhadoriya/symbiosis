import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SSODL Online MBA Degree | Limited Seats | Apply Now',
  description:
    'Achieve career success with the prestigious SSODL Online MBA Degree.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.className}>
      {/* ❌ font-sans REMOVE */}
      <body className="antialiased">{children}</body>
    </html>
  );
}