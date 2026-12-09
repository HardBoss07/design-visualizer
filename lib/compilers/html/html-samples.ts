import { CC0_SAMPLES, sampleByUrl } from '@/lib/samples';

const SVG_BY_ID: Record<string, string> = {
  geometric: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Geometric architecture study">
  <rect width="1200" height="800" fill="#e7e0d2"/>
  <rect x="90" y="120" width="330" height="560" fill="#c94f2e"/>
  <rect x="420" y="240" width="290" height="440" fill="#e4b53c"/>
  <circle cx="880" cy="300" r="180" fill="#1f3d5c"/>
  <rect x="700" y="480" width="410" height="200" fill="#2f6b57"/>
  <rect x="90" y="680" width="660" height="12" fill="#1c1a17"/>
  <rect x="756" y="120" width="12" height="560" fill="#1c1a17"/>
  <circle cx="880" cy="300" r="98" fill="#e7e0d2"/>
  <path d="M90 120h1020v560H90z" fill="none" stroke="#1c1a17" stroke-width="10"/>
  <path d="M420 240v440M700 480v200M90 520h330" stroke="#1c1a17" stroke-width="10"/>
  <text x="110" y="180" font-family="monospace" font-size="28" fill="#1c1a17" letter-spacing="4">BAUHAUS / PLATE 04</text>
</svg>`,
  botanical: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Botanical line art">
  <rect width="1200" height="800" fill="#f3efe4"/>
  <g fill="none" stroke="#2f4a32" stroke-width="5" stroke-linecap="round">
    <path d="M600 720C600 560 596 420 610 250c8-96 40-150 92-190"/>
    <path d="M608 560c-70-22-132-70-166-140-26-54-24-104-8-142"/>
    <path d="M613 470c82-18 150-64 190-128 30-48 38-100 28-146"/>
    <path d="M606 640c-48-4-92-20-128-50"/>
  </g>
  <g fill="#8fae7c" fill-opacity="0.55" stroke="#2f4a32" stroke-width="4">
    <path d="M612 250c-44-58-46-112-8-158 54 34 78 86 70 146-20 12-42 16-62 12z"/>
    <path d="M600 400c-64-14-112-54-128-116 68-18 122 2 158 58-6 24-16 44-30 58z"/>
    <path d="M620 330c58-30 100-76 110-140 54 30 76 82 60 142-52 24-108 24-170-2z"/>
    <path d="M596 510c-56-8-102-40-126-92 54-16 102-4 140 36-2 24-6 42-14 56z"/>
    <path d="M626 470c44-22 94-24 144-6-8 52-40 92-94 112-32-28-50-62-50-106z"/>
  </g>
  <g font-family="monospace" fill="#2f4a32">
    <text x="80" y="90" font-size="26" letter-spacing="6">HERBARIUM / SPECIMEN 118</text>
    <text x="80" y="740" font-size="20" letter-spacing="3">PLATEA ARBOREA - LINE STUDY</text>
  </g>
</svg>`,
  topographic: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Topographic contour map">
  <rect width="1200" height="800" fill="#e8e3d6"/>
  <g fill="none" stroke="#8a6e4b" stroke-width="3">
    <path d="M170 640c-30-120 40-260 150-300s210 6 240 96 6 210-96 268-264 56-294-64z"/>
    <path d="M215 620c-22-96 32-210 124-244s174 8 198 78 2 170-80 216-220 46-242-50z"/>
    <path d="M262 598c-16-74 26-162 98-188s138 8 156 62 0 134-64 170-174 34-190-44z"/>
    <path d="M310 574c-10-52 20-114 72-132s102 6 114 44-2 96-48 122-128 18-138-34z"/>
    <path d="M360 550c-4-30 14-68 46-78s64 4 72 26-2 58-32 74-82 10-86-22z"/>
  </g>
  <g fill="none" stroke="#6b8a6f" stroke-width="3">
    <path d="M760 210c60-60 180-60 246 0s66 176 0 240-186 64-246 0-60-180 0-240z"/>
    <path d="M800 252c44-44 132-44 180 0s48 128 0 176-136 48-180 0-44-132 0-176z"/>
    <path d="M842 296c28-28 84-28 114 0s30 82 0 112-86 30-114 0-28-84 0-112z"/>
  </g>
  <g fill="none" stroke="#4b6b52" stroke-width="3">
    <path d="M880 420c40-30 110-20 132 26s0 100-50 112-104-16-112-62 10-60 30-76z"/>
  </g>
  <g fill="#5a4a36" font-family="monospace">
    <text x="80" y="90" font-size="26" letter-spacing="6">RELIEF SURVEY / SHEET 27</text>
    <text x="80" y="740" font-size="20" letter-spacing="3">CONTOUR INTERVAL 40M - DATUM WGS84</text>
  </g>
</svg>`,
  hardware: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Retro hardware diagram">
  <rect width="1200" height="800" fill="#d9d4c8"/>
  <rect x="120" y="140" width="960" height="520" rx="18" fill="#c3beb2" stroke="#26241f" stroke-width="8"/>
  <rect x="170" y="190" width="420" height="300" rx="8" fill="#241f1a" stroke="#26241f" stroke-width="6"/>
  <rect x="200" y="220" width="360" height="240" fill="#14110e"/>
  <g stroke="#ffb000" stroke-width="3" fill="none" opacity="0.9">
    <path d="M220 380c30-90 60 70 90-10s60-80 90 10 60 40 90-30"/>
    <path d="M220 420h340M220 250h340"/>
  </g>
  <g fill="#26241f">
    <circle cx="700" cy="250" r="46"/>
    <circle cx="840" cy="250" r="46"/>
    <circle cx="980" cy="250" r="46"/>
    <rect x="670" y="350" width="330" height="46" rx="6"/>
    <rect x="670" y="430" width="150" height="80" rx="6"/>
    <rect x="850" y="430" width="150" height="80" rx="6"/>
  </g>
  <g fill="#d9d4c8">
    <circle cx="700" cy="250" r="14"/>
    <circle cx="840" cy="250" r="14"/>
    <circle cx="980" cy="250" r="14"/>
  </g>
  <g font-family="monospace" fill="#26241f">
    <text x="160" y="120" font-size="26" letter-spacing="6">DECK-04 / SERVICE PLATE</text>
    <text x="700" y="340" font-size="16" letter-spacing="3">GAIN</text>
    <text x="160" y="720" font-size="20" letter-spacing="3">TAPE TRANSPORT - SCHEMATIC REV C</text>
  </g>
</svg>`,
};

/** Self-contained CC0 image metadata with an inlined data URI for offline HTML exports. */
export interface InlineSample {
  id: string;
  label: string;
  credit: string;
  url: string;
  dataUri: string;
}

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Resolve a sample image URL or data URI to an inline SVG data URI.
 *
 * @param url Sample asset URL or uploaded data URI.
 * @returns Inline data URI string.
 */
export function sampleDataUri(url: string): string {
  if (url.startsWith('data:')) return url;
  const sample = sampleByUrl(url);
  const svg = sample ? SVG_BY_ID[sample.id] : undefined;
  if (svg) return svgToDataUri(svg);
  const fallback = SVG_BY_ID.geometric;
  return svgToDataUri(fallback);
}

/** Every built-in SVG data URI, keyed by sample id. Emitted once into <script>. */
export function sampleDataUriById(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const sample of CC0_SAMPLES) {
    map[sample.id] = svgToDataUri(SVG_BY_ID[sample.id] ?? SVG_BY_ID.geometric);
  }
  return map;
}

/** All built-in CC0 samples, pre-inlined so the export works from file://. */
export function inlineSamples(): InlineSample[] {
  return CC0_SAMPLES.map((sample) => ({
    id: sample.id,
    label: sample.label,
    credit: sample.credit,
    url: sample.url,
    dataUri: svgToDataUri(SVG_BY_ID[sample.id] ?? SVG_BY_ID.geometric),
  }));
}

/**
 * Resolve display metadata and inline data URI for the currently selected media lab image.
 *
 * @param activeSampleUrl Active sample URL or uploaded data URI.
 * @returns Sample metadata record for the exported media lab frame.
 */
export function activeSampleMeta(activeSampleUrl: string): {
  id: string;
  label: string;
  credit: string;
  dataUri: string;
} {
  if (activeSampleUrl.startsWith('data:')) {
    return {
      id: '__upload__',
      label: 'Uploaded reference',
      credit: 'UPLOAD // local file',
      dataUri: activeSampleUrl,
    };
  }
  const sample = sampleByUrl(activeSampleUrl);
  if (!sample) {
    const first = CC0_SAMPLES[0];
    return {
      id: first.id,
      label: first.label,
      credit: first.credit,
      dataUri: svgToDataUri(SVG_BY_ID[first.id] ?? SVG_BY_ID.geometric),
    };
  }
  return {
    id: sample.id,
    label: sample.label,
    credit: sample.credit,
    dataUri: sampleDataUri(activeSampleUrl),
  };
}
