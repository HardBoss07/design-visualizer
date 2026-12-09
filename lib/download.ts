/**
 * Trigger a client-side file download from a `Blob` and revoke the temporary object URL.
 * @param filename Suggested download filename.
 * @param blob Binary or text Blob payload.
 */
export function triggerBlobDownload(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
