export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex h-screen w-full items-center justify-center bg-surface">
      <span
        aria-hidden="true"
        className="h-14 w-14 animate-spin rounded-full border-4 border-brand-soft border-t-pink-500 motion-reduce:animate-none"
      />
      <span className="sr-only">กำลังโหลด…</span>
    </div>
  );
}
