import type { Metadata } from 'next';
import { PRESET_COUNT } from '@/styles/registry';
import './globals.css';
import '@/styles/primitives.css';

export const metadata: Metadata = {
  title: `Design Visualizer - ${PRESET_COUNT} Aesthetic Systems`,
  description: `A client-side design system workbench: browse ${PRESET_COUNT} visual aesthetics, tune tokens in OKLCH, inspect interactive states, preview CC0 imagery and export CSS, Tailwind v4 and DESIGN.md.`,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className="h-full overflow-hidden bg-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}
