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
      <div className="bg-surface-raised rounded-2xl border border-border p-10 text-center text-fg-muted">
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
              className={`w-full text-left p-3 rounded-xl border transition-colors ${
                isSelected ? "bg-primary text-primary-fg border-primary" : "bg-surface-raised text-fg border-border hover:bg-brand-soft"
              }`}
            >
              <p className="font-semibold text-sm">{cleanFileName(file.file_name)}</p>
            </button>
          );
        })}
      </div>

      {/* ฝั่งขวา: จอ Preview */}
      <div className="lg:w-2/3 bg-surface-raised p-3 rounded-2xl shadow-card border border-border">
        <div className="aspect-[1/1.4] rounded-xl overflow-hidden bg-white">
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
