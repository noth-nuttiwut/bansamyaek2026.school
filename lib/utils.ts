

// ฟังก์ชันแปลง URL Google Drive ให้แสดงผลได้ (ใช้เทคนิค no-referrer)
export const getDisplayUrl = (url : string) => {
  const fileId = url.match(/[-\w]{25,}/);
  return fileId ? `https://lh3.googleusercontent.com/u/0/d/${fileId[0]}` : url;
};

export const cleanFileName = (fileName: string) => {
  return fileName.replace(/\.[^/.]+$/, '');
}
