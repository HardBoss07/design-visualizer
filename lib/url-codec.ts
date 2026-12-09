export { decodeBase64Url, encodeBase64Url } from './url-codec/base64';
export {
  isShareUrlCompressionAvailable,
  shouldWarnAboutShareUrlLength,
} from './url-codec/compression';
export { computeTokenDiff, hasTokenDiff } from './url-codec/diff';
export {
  compressDiffToHash,
  decompressDiffFromHash,
  extractDiffPayloadFromHash,
} from './url-codec/hash';
export {
  buildFullShareableUrl,
  readBaseLocationHref,
  readWindowHash,
  safeReplaceThemeUrlWithHash,
} from './url-codec/share-url';
