"use client";
import Image from 'next/image';
import { useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Search, X } from 'lucide-react';
import { cleanFileName } from '@/lib/utils';
import {
  FILE_KIND_LABEL, driveDownloadUrl, driveImageUrl, drivePreviewUrl, getFileKind, type DriveFileKind,
} from '@/lib/driveFiles';
import type { ITAFile, ITAGroup } from '@/types/ita';

interface FileEntry extends ITAFile {
  /** Position in the ordered list (stable while the list is filtered). */
  index: number;
  name: string;
  kind: DriveFileKind;
}

/**
 * The Drive script lists newest uploads first. Documents read best in upload order (part 1, part 2…),
 * grouped by subfolder ("1. …", "2. …"); folders that hold only images (e.g. the O7 newsletter)
 * are shown newest first as a gallery.
 */
function orderFiles(files: ITAFile[]): { list: FileEntry[]; gallery: boolean } {
  const gallery = files.length > 0 && files.every((f) => getFileKind(f.file_name) === 'image');
  const ordered = gallery ? [...files] : [...files].reverse();
  if (!gallery) {
    // Array.prototype.sort is stable, so upload order is kept inside each subfolder.
    ordered.sort((a, b) => (a.folder_name || '').localeCompare(b.folder_name || '', 'th', { numeric: true }));
  }
  return {
    gallery,
    list: ordered.map((f, index) => ({ ...f, index, name: cleanFileName(f.file_name), kind: getFileKind(f.file_name) })),
  };
}

const DESKTOP_QUERY = '(min-width: 1024px)';
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
/** false on the server and on phones/tablets; the inline viewer (and its iframe) is desktop-only. */
const useIsDesktop = () =>
  useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, () => false);

const toolButton =
  'inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-surface-raised px-2.5 font-heading text-sm font-semibold text-fg transition-colors hover:bg-surface-sunken';
const toolButtonPrimary =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 font-heading text-sm font-semibold text-primary-fg transition-colors hover:bg-primary-hover';

function KindBadge({ kind }: { kind: DriveFileKind }) {
  return (
    <span className="mt-0.5 w-10 shrink-0 rounded border border-border-strong py-px text-center font-heading text-[0.65rem] font-bold text-fg-muted">
      {FILE_KIND_LABEL[kind]}
    </span>
  );
}

function OpenLinks({ file }: { file: FileEntry }) {
  return (
    <>
      <a href={file.url} target="_blank" rel="noopener noreferrer" className={toolButton}>
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        <span>เปิด<span className="hidden sm:inline">แท็บใหม่</span></span>
        <span className="sr-only">(เปิดในแท็บใหม่)</span>
      </a>
      <a href={driveDownloadUrl(file.url)} className={toolButtonPrimary}>
        <Download className="h-4 w-4" aria-hidden="true" />
        ดาวน์โหลด
      </a>
    </>
  );
}

export default function ItaDetailContent({ group }: { group: ITAGroup }) {
  const { list: files, gallery } = useMemo(() => orderFiles(group.files), [group.files]);
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isDesktop = useIsDesktop();

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? files.filter((f) => f.name.toLowerCase().includes(q)) : files;
  }, [files, query]);

  const current = files[selected] ?? files[0];
  if (!current) {
    return (
      <p className="rounded-2xl border border-border bg-surface-raised p-10 text-center text-fg-muted">
        ยังไม่มีเอกสารเผยแพร่ในหัวข้อนี้
      </p>
    );
  }

  const total = files.length;
  const step = (delta: number) => setSelected((i) => (i + delta + total) % total);
  const open = (index: number) => {
    setSelected(index);
    // Documents open inline on desktop; galleries and phones/tablets use the full-screen viewer.
    if (gallery || !isDesktop) {
      setSheetOpen(true);
      dialogRef.current?.showModal();
    }
  };
  const onDialogKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const position = `${current.index + 1} / ${total}`;

  const filter = total > 8 && (
    <div className="relative mb-3">
      <label htmlFor="ita-file-search" className="sr-only">ค้นหาไฟล์ในหัวข้อนี้</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
      <input
        id="ita-file-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ค้นหาไฟล์ในหัวข้อนี้"
        className="min-h-11 w-full rounded-lg border border-border-strong bg-surface py-2 pl-9 pr-3 text-sm text-fg placeholder:text-fg-muted focus:border-brand"
      />
    </div>
  );
  const noMatch = shown.length === 0 && (
    <p className="px-2 py-6 text-center text-sm text-fg-muted">ไม่พบไฟล์ที่ตรงกับ “{query}”</p>
  );

  // Subfolder groups, in list order.
  const groups: { folder: string; files: FileEntry[] }[] = [];
  for (const f of shown) {
    const last = groups[groups.length - 1];
    if (last && last.folder === (f.folder_name || '')) last.files.push(f);
    else groups.push({ folder: f.folder_name || '', files: [f] });
  }

  return (
    <>
      {gallery ? (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-fg-muted">{total} รายการ · เรียงจากล่าสุด · กดเพื่อดูขนาดเต็ม</p>
            {filter && <div className="w-full max-w-sm [&>div]:mb-0">{filter}</div>}
          </div>
          {noMatch}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {shown.map((f) => (
              <li key={f.url}>
                <button
                  type="button"
                  onClick={() => open(f.index)}
                  className="group block w-full overflow-hidden rounded-xl border border-border bg-surface-raised text-left transition-colors hover:border-sec"
                >
                  <span className="relative block aspect-[3/4] bg-surface-sunken">
                    <Image
                      src={driveImageUrl(f.url, 600)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="block px-3 py-2 text-sm leading-snug text-fg">{f.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-6">
          {/* File list: full-width cards on phones, a sticky side panel on desktop. */}
          <div className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-2xl lg:border lg:border-border lg:bg-surface-raised lg:p-3">
            {filter}
            {noMatch}
            {groups.map((g) => (
              <div key={g.folder || '_root'} className="mb-2">
                {g.folder && (
                  <h2 className="flex justify-between gap-2 px-1 pb-1.5 pt-3 font-heading text-sm font-semibold text-sec-text lg:px-2">
                    <span>{g.folder}</span>
                    <span className="text-fg-muted">{g.files.length}</span>
                  </h2>
                )}
                <ul className="space-y-2 lg:space-y-0.5">
                  {g.files.map((f) => (
                    <li key={f.url}>
                      <button
                        type="button"
                        onClick={() => open(f.index)}
                        aria-current={f.index === current.index ? 'true' : undefined}
                        className="flex min-h-11 w-full items-start gap-2.5 rounded-lg border border-l-4 border-border border-l-sec bg-surface-raised px-3 py-2.5 text-left text-sm leading-snug text-fg lg:border-0 lg:border-l-[3px] lg:border-l-transparent lg:bg-transparent lg:px-2.5 lg:py-2 lg:hover:bg-surface-sunken lg:aria-[current=true]:border-l-sec lg:aria-[current=true]:bg-sec-soft lg:aria-[current=true]:font-semibold lg:aria-[current=true]:text-heading"
                      >
                        <KindBadge kind={f.kind} />
                        <span className="min-w-0 break-words">{f.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Inline viewer (desktop only). */}
          <section aria-label="ตัวดูเอกสาร" className="hidden min-w-0 overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card lg:block">
            <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2.5">
              <KindBadge kind={current.kind} />
              <h2 className="min-w-48 flex-1 font-heading text-base font-semibold leading-snug text-heading">{current.name}</h2>
              <span className="whitespace-nowrap text-sm text-fg-muted">ไฟล์ {position}</span>
              <button type="button" onClick={() => step(-1)} className={toolButton} aria-label="ไฟล์ก่อนหน้า">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} className={toolButton} aria-label="ไฟล์ถัดไป">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <OpenLinks file={current} />
            </div>
            <div className="h-[calc(100dvh-13rem)] min-h-[32rem] bg-surface-sunken p-3">
              {isDesktop && (
                <iframe
                  key={current.url}
                  src={drivePreviewUrl(current.url)}
                  title={`เอกสาร: ${current.name}`}
                  className="h-full w-full rounded-lg border-0 bg-white"
                  allowFullScreen
                />
              )}
            </div>
          </section>
        </div>
      )}

      {/* Full-screen viewer: galleries on every screen size, documents on phones/tablets. */}
      <dialog
        ref={dialogRef}
        aria-label={`ตัวดู: ${current.name}`}
        onClose={() => setSheetOpen(false)}
        onKeyDown={onDialogKey}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-surface p-0 text-fg backdrop:bg-black/70 open:flex open:flex-col"
      >
        {sheetOpen && (
          <>
            <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-3 py-2">
              <button type="button" onClick={() => dialogRef.current?.close()} className={toolButton} aria-label="ปิดตัวดู">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <h2 className="min-w-0 flex-1 truncate font-heading text-base font-semibold text-heading">{current.name}</h2>
              <span className="whitespace-nowrap text-sm text-fg-muted">{position}</span>
            </div>
            <div className="relative min-h-0 flex-1 bg-surface-sunken p-2">
              {gallery ? (
                <Image
                  key={current.url}
                  src={driveImageUrl(current.url, 1600)}
                  alt={current.name}
                  fill
                  sizes="100vw"
                  className="object-contain p-2"
                />
              ) : (
                <iframe
                  key={current.url}
                  src={drivePreviewUrl(current.url)}
                  title={`เอกสาร: ${current.name}`}
                  className="h-full w-full rounded-lg border-0 bg-white"
                  allowFullScreen
                />
              )}
            </div>
            <div className="flex items-center gap-2 border-t border-border bg-surface-raised px-3 py-2.5 [&>a]:flex-1">
              <button type="button" onClick={() => step(-1)} className={toolButton} aria-label="ไฟล์ก่อนหน้า">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <OpenLinks file={current} />
              <button type="button" onClick={() => step(1)} className={toolButton} aria-label="ไฟล์ถัดไป">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
