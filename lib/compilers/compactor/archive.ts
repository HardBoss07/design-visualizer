import JSZip from 'jszip';

export interface ArchiveFile {
  name: string;
  content: string;
}

/** Bundle the four exports into one readable .zip archive. */
export async function buildExportArchive(files: readonly ArchiveFile[]): Promise<Blob> {
  const zip = new JSZip();
  for (const file of files) zip.file(file.name, file.content);
  return zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });
}

export function designSystemArchiveName(presetId: string): string {
  return `${presetId}-design-system.zip`;
}
