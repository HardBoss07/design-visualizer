/**
 * Descriptor for a built-in Creative Commons Zero reference artwork asset.
 */
export interface Cc0Sample {
  /** Unique sample identifier. */
  id: string;
  /** Human-readable artwork title. */
  label: string;
  /** Public path under `/samples`. */
  url: string;
  /** Attribution and category label shown inside the media studio frame. */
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

/** Default sample artwork URL displayed on initial stage render. */
export const DEFAULT_SAMPLE_URL = CC0_SAMPLES[0].url;

/**
 * Finds a built-in CC0 sample entry matching the provided URL.
 * @param url Sample asset URL or uploaded data URL.
 * @returns Matching `Cc0Sample` descriptor or `undefined` for custom uploads.
 */
export function sampleByUrl(url: string): Cc0Sample | undefined {
  return CC0_SAMPLES.find((sample) => sample.url === url);
}
