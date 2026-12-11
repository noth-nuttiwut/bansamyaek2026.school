/**
 * URL helpers for files published from Google Drive (ITA documents, newsletters).
 * All files are shared publicly by the school; these URLs need no sign-in.
 */

export type DriveFileKind = 'pdf' | 'image' | 'doc' | 'other';

/** Drive file id from a drive.google.com or docs.google.com URL (…/d/<id>/… or ?id=<id>). */
export function getDriveFileId(url: string): string | undefined {
  return url.match(/\/d\/([-\w]{20,})/)?.[1] ?? url.match(/[?&]id=([-\w]{20,})/)?.[1];
}

/**
 * Embeddable preview. Drive's own viewer handles PDF, images and Office files, so Google Docs
 * links (…/edit, used for uploaded .doc files) are also opened through it.
 */
export function drivePreviewUrl(url: string): string {
  const id = getDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
}

/** Direct download (Drive may show its own confirmation page for very large files). */
export function driveDownloadUrl(url: string): string {
  const id = getDriveFileId(url);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
}

/** Image (or PDF first-page) rendition at the given width, served by Google's image CDN. */
export function driveImageUrl(url: string, width: number): string {
  const id = getDriveFileId(url);
  return id ? `https://lh3.googleusercontent.com/d/${id}=w${width}` : url;
}

export function getFileKind(fileName: string): DriveFileKind {
  const ext = fileName.match(/\.([^.]+)$/)?.[1]?.toLowerCase() ?? '';
  if (ext === 'pdf') return 'pdf';
  if (['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'].includes(ext)) return 'image';
  if (['doc', 'docx', 'odt', 'rtf'].includes(ext)) return 'doc';
  return 'other';
}

export const FILE_KIND_LABEL: Record<DriveFileKind, string> = {
  pdf: 'PDF',
  image: 'รูป',
  doc: 'DOC',
  other: 'ไฟล์',
};
