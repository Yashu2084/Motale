import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MOTALE — Sculptural Form | Every Bottle Has a Story',
  description:
    'Rooted in Earth. Made for Today. Discover the MOTALE Sculptural Form 1 Litre vessel—inspired by the traditional Indian matka.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4EFE5] text-[#30251F] font-sans selection:bg-[#A65337] selection:text-[#F4EFE5]">
        {children}
      </body>
    </html>
  );
}
