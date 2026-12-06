import type { Metadata } from 'next';
import './globals.css';
import '@/styles/primitives.css';

const GOOGLE_FONTS =
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800&family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Courier+Prime:wght@400;700&family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700;900&family=Orbitron:wght@600;800;900&family=Oswald:wght@500;700&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,600;0,800;0,900;1,600&family=Press+Start+2P&family=Space+Grotesk:wght@400;500;700&family=Syne:wght@700;800&family=UnifrakturMaguntia&family=VT323&display=swap';

export const metadata: Metadata = {
  title: 'Design Visualizer - 100 Aesthetic Systems',
  description:
    'A client-side design system workbench: browse 100 visual aesthetics, tune tokens in OKLCH, inspect interactive states, preview CC0 imagery and export CSS, Tailwind v4 and DESIGN.md.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={GOOGLE_FONTS} rel="stylesheet" />
      </head>
      <body className="h-full overflow-hidden bg-slate-950 font-sans">{children}</body>
    </html>
  );
}
