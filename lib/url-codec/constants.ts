/** Hash query key carrying the compressed token diff payload. */
export const HASH_KEY = 'd';
/** Payload flag marking an uncompressed UTF-8 JSON body. */
export const FLAG_UNCOMPRESSED = 0x00;
/** Payload flag marking a raw-deflate compressed body. */
export const FLAG_DEFLATE_RAW = 0x01;
/** Current share hash format version byte. */
export const FORMAT_VERSION = 0x02;
/** URL length above which uncompressed share links risk truncation. */
export const SHARE_URL_SAFE_LENGTH = 2000;
/** Object keys that must never be read or written from parsed payloads. */
export const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
