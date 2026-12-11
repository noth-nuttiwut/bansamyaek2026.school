import { getAllStaffImages } from '@/lib/googleDrive';
import { cleanFileName } from '@/lib/utils';

export interface Director {
  /** Full name with title, taken from the photo's file name. */
  name: string;
  /** Drive URL of the photo; pass it through driveImageUrl() for display. */
  photoUrl: string;
}

/** The director's photo and name from the Drive staff folder "ผู้บริหาร", or null if missing. */
export async function getDirector(): Promise<Director | null> {
  const folder = (await getAllStaffImages()).find((item) => item.folder_name.includes('ผู้บริหาร'));
  const photo = folder?.files[0];
  if (!photo) return null;
  // File names are the director's name; collapse the double space some uploads contain.
  const name = cleanFileName(photo.file_name).replace(/\s+/g, ' ').trim();
  return name ? { name, photoUrl: photo.url } : null;
}
