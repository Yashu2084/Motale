import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  DM_Sans,
  Instrument_Serif,
} from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MOTALE — Sculptural Form | Every Bottle Has a Story',
  description:
    'Rooted in Earth. Made for Today. MOTALE reimagines the traditional Indian matka into a contemporary 1 Litre sculptural vessel.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${instrument.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4EFE5] text-[#30251F] font-sans selection:bg-[#A65337] selection:text-[#F4EFE5]">
        {children}
      </body>
    </html>
  );
}
