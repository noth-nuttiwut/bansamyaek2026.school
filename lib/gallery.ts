import { cache } from 'react';
import { getDriveFileId, getFileKind } from '@/lib/driveFiles';
import { getGalleryUrls } from '@/lib/googleDrive';

/**
 * Activity gallery data: one album per Drive gallery folder, photos in Drive order (owner's choice,
 * 2026-12-11). File names are not shown to visitors; photos are named "album + position" instead.
 */

export interface GalleryAlbum {
  /** Folder name in Drive, shown as the album title (Thai). */
  name: string;
  /** Drive file ids of the album's photos, in Drive order. */
  photos: string[];
}

export const getAlbums = cache(async (): Promise<GalleryAlbum[]> => {
  const folders = await getGalleryUrls();
  return folders
    .map((folder) => ({
      name: folder.folder_name.trim(),
      photos: folder.files
        .filter((file) => getFileKind(file.file_name) === 'image')
        .map((file) => getDriveFileId(file.url) ?? file.url.match(/[-\w]{25,}/)?.[0])
        .filter((id): id is string => Boolean(id)),
    }))
    .filter((album) => album.name && album.photos.length > 0);
});

/** Unprefixed path of an album page. Album names are Thai; the path segment is percent-encoded. */
export const albumPath = (name: string) => `/gallery/${encodeURIComponent(name)}`;

/** The album for a route parameter, which may arrive encoded or decoded. */
export function findAlbum(albums: GalleryAlbum[], param: string): GalleryAlbum | undefined {
  let name = param;
  try {
    name = decodeURIComponent(param);
  } catch {
    // Not percent-encoded: use as is.
  }
  return albums.find((album) => album.name === name.trim());
}

/**
 * Source URL of a gallery photo for next/image. Google's image server resizes on request, so the
 * optimizer downloads a copy close to the size it needs instead of the full-size original
 * (0.6–1.5 MB per photo), which made the first visit slow (see docs/design/PHASE5_GALLERY_PROPOSAL.md).
 */
export function photoSrc(id: string, size: 'thumb' | 'large'): string {
  return `https://lh3.googleusercontent.com/d/${id}=w${size === 'thumb' ? 800 : 2048}`;
}
