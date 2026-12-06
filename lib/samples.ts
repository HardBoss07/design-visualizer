export interface Cc0Sample {
  id: string;
  label: string;
  url: string;
  credit: string;
}

/** Built-in CC0 / public-domain sample artwork shipped in /public/samples. */
export const CC0_SAMPLES: Cc0Sample[] = [
  {
    id: 'geometric',
    label: 'Geometric Architecture',
    url: '/samples/geometric-architecture.svg',
    credit: 'CC0 · studio vector study',
  },
  {
    id: 'botanical',
    label: 'Botanical Line Art',
    url: '/samples/botanical-line-art.svg',
    credit: 'CC0 · herbarium plate',
  },
  {
    id: 'topographic',
    label: 'Topographic Contour',
    url: '/samples/topographic-contour.svg',
    credit: 'CC0 · relief survey',
  },
  {
    id: 'hardware',
    label: 'Retro Hardware',
    url: '/samples/retro-hardware.svg',
    credit: 'CC0 · service schematic',
  },
];

export const DEFAULT_SAMPLE_URL = CC0_SAMPLES[0].url;

export function sampleByUrl(url: string): Cc0Sample | undefined {
  return CC0_SAMPLES.find((sample) => sample.url === url);
}
