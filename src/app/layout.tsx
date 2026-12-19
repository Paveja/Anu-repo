import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Addition Calculator',
  description: 'Add two numbers and see their sum.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} min-h-full antialiased`}>
      <body className="bg-background text-foreground min-h-full font-sans">{children}</body>
    </html>
  );
}
