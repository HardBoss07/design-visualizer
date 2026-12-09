/** Prefix shared by all generated hybrid random preset IDs. */
export const RANDOM_ID_PREFIX = 'random-';

const RANDOM_SEED_LENGTH = 10;
const BASE36_ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';
const RANDOM_SEED_RE = /^[a-z0-9]{10}$/;

/**
 * Compute an unsigned 32-bit FNV-1a hash of a string.
 *
 * @param input Input string to hash.
 * @param seed Initial FNV offset seed.
 * @returns Unsigned 32-bit integer hash.
 */
export function hashString(input: string, seed = 2166136261): number {
  let hash = seed;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Build a deterministic pseudo-random number generator seeded from a string.
 *
 * @param seed Seed string driving the PRNG sequence.
 * @returns Zero-argument generator yielding floats in `[0, 1)`.
 */
export function createRng(seed: string): () => number {
  let a = hashString(seed, 0x9e3779b9) || 1;
  let b = hashString(seed, 0x85ebca6b) || 2;
  let c = hashString(seed, 0xc2b2ae35) || 3;
  let d = hashString(seed, 0x27d4eb2f) || 4;

  for (let index = 0; index < 12; index += 1) {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = ((c << 21) | (c >>> 11)) + t;
  }

  return () => {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = ((c << 21) | (c >>> 11)) + t;
    return (t >>> 0) / 4294967296;
  };
}

function randomSeedValue(): string {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    let result = '';
    const bytes = new Uint8Array(16);
    while (result.length < RANDOM_SEED_LENGTH) {
      cryptoObj.getRandomValues(bytes);
      for (let index = 0; index < bytes.length && result.length < RANDOM_SEED_LENGTH; index += 1) {
        if (bytes[index] < 252) {
          result += BASE36_ALPHABET[bytes[index] % 36];
        }
      }
    }
    return result;
  }
  let result = '';
  for (let index = 0; index < RANDOM_SEED_LENGTH; index += 1) {
    result += BASE36_ALPHABET[Math.floor(Math.random() * 36)];
  }
  return result;
}

/**
 * Extract a validated 10-character base36 seed from a `random-<seed>` style identifier.
 *
 * @param styleParam Style ID or query parameter value.
 * @returns Normalized lowercase seed or `null` when invalid.
 */
export function parseRandomSeed(styleParam: string): string | null {
  if (!styleParam.startsWith(RANDOM_ID_PREFIX)) return null;
  const seed = styleParam.slice(RANDOM_ID_PREFIX.length).toLowerCase();
  return RANDOM_SEED_RE.test(seed) ? seed : null;
}

/**
 * Generate a fresh 10-character base36 seed that differs from `excludeSeed`.
 *
 * @param excludeSeed Optional previous seed to avoid repeating.
 * @returns 10-character alphanumeric seed.
 */
export function createRandomSeed(excludeSeed?: string): string {
  for (let attempt = 0; attempt < 32; attempt += 1) {
    const seed = randomSeedValue();
    if (seed !== excludeSeed) return seed;
  }
  const fallback = hashString(excludeSeed ?? '0')
    .toString(36)
    .padStart(RANDOM_SEED_LENGTH, '0')
    .slice(-RANDOM_SEED_LENGTH);
  return fallback === excludeSeed ? `${'0'.repeat(RANDOM_SEED_LENGTH - 1)}1` : fallback;
}

/**
 * Return a Fisher-Yates shuffled copy of `items` using the provided PRNG.
 *
 * @param items Source list to shuffle.
 * @param rng Deterministic random number generator.
 * @returns Shuffled shallow copy of `items`.
 */
export function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const pool = [...items];
  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    [pool[index], pool[swap]] = [pool[swap], pool[index]];
  }
  return pool;
}
