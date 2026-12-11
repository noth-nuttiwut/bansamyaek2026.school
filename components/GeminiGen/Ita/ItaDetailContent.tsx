"use client";
import { useMemo, useState } from 'react';
import { cleanFileName } from '@/libs/utils';
import type { ITAFile, ITAGroup } from '@/types/ita';

const toPreviewUrl = (url: string) => url.replace('/view', '/preview');

export default function ItaDetailContent({ group }: { group: ITAGroup }) {
  // Show the list in reverse order (latest uploads first). Copy before reversing:
  // Array.prototype.reverse mutates, and mutating props during render flipped the
  // list on every re-render.
  const files = useMemo(() => [...group.files].reverse(), [group.files]);
  const [selectedUrl, setSelectedUrl] = useState<string | undefined>(files[0]?.url);
  const selectedFile: ITAFile | undefined = files.find((file) => file.url === selectedUrl) ?? files[0];

  if (!selectedFile) {
    return (
      <div className="bg-white rounded-3xl border border-stone-200 p-10 text-center text-gray-600">
        ยังไม่มีเอกสารเผยแพร่ในหัวข้อนี้
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
      {/* ฝั่งซ้าย: เมนูเลือกไฟล์ */}
      <div className={`lg:w-1/3 space-y-3 ${files.length > 4 ? 'h-[30vh]' : 'h-[15vh]'} md:h-[45vh] overflow-y-auto`}>
        {files.map((file) => {
          const isSelected = file.url === selectedFile.url;
          return (
            <button
              key={file.url}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedUrl(file.url)}
              className={`w-full text-left p-3 rounded-2xl border transition-all ${
                isSelected ? "bg-orange-600 text-white shadow-lg" : "bg-white hover:bg-orange-50"
              }`}
            >
              <p className="font-bold text-sm">{cleanFileName(file.file_name)}</p>
            </button>
          );
        })}
      </div>

      {/* ฝั่งขวา: จอ Preview */}
      <div className="lg:w-2/3 bg-white p-4 rounded-[2.5rem] shadow-xl border border-stone-100">
        <div className="aspect-[1/1.4] rounded-2xl overflow-hidden bg-stone-100">
          <iframe
            src={toPreviewUrl(selectedFile.url)}
            title={`ตัวอย่างเอกสาร: ${cleanFileName(selectedFile.file_name)}`}
            className="w-full h-full border-0"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
