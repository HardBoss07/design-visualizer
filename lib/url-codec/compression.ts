import { FORMAT_VERSION, SHARE_URL_SAFE_LENGTH } from './constants';

async function readStreamBytes(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let totalLength = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      totalLength += value.length;
    }
  }

  const output = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}

export async function deflateRaw(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const stream = new CompressionStream('deflate-raw');
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(input.byteLength);
    copy.set(input);
    const writePromise = writer.write(copy).then(() => writer.close());
    const [compressed] = await Promise.all([readStreamBytes(stream.readable), writePromise]);
    return compressed;
  } catch {
    return null;
  }
}

export async function inflateRaw(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const stream = new DecompressionStream('deflate-raw');
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(input.byteLength);
    copy.set(input);
    const writePromise = writer.write(copy).then(() => writer.close());
    const [decompressed] = await Promise.all([readStreamBytes(stream.readable), writePromise]);
    return decompressed;
  } catch {
    return null;
  }
}

export function withVersion(flag: number, payload: Uint8Array): Uint8Array {
  const result = new Uint8Array(payload.length + 2);
  result[0] = FORMAT_VERSION;
  result[1] = flag;
  result.set(payload, 2);
  return result;
}

/** Whether the current environment exposes native deflate compression. */
export function isShareUrlCompressionAvailable(): boolean {
  return typeof CompressionStream !== 'undefined';
}

/**
 * Check whether a share URL needs a fallback warning.
 * True only when compression is unavailable and the URL exceeds the safe length.
 *
 * @param url Fully built shareable URL.
 * @returns True when the URL is likely to be truncated by chat apps or browsers.
 */
export function shouldWarnAboutShareUrlLength(url: string): boolean {
  return !isShareUrlCompressionAvailable() && url.length > SHARE_URL_SAFE_LENGTH;
}
