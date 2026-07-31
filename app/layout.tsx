import type { Metadata } from 'next';
import './globals.css';

import {
  playfair,
  cormorant,
  cinzel,
  greatVibes,
  poppins,
} from '@/lib/fonts';

export const metadata: Metadata = {
  title: {
    default: 'Wedding Invitation',
    template: '%s | Wedding Invitation',
  },
  description:
    'A luxury digital Christian wedding invitation with cinematic animations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={[
        playfair.variable,
        cormorant.variable,
        cinzel.variable,
        greatVibes.variable,
        poppins.variable,
      ].join(' ')}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-text antialiased">
        {children}
      </body>
    </html>
  );
}