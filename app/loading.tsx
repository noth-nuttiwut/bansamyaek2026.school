export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex justify-center w-full h-screen items-center bg-gradient-to-b from-amber-100 to-slate-50"
    >
      <span
        aria-hidden="true"
        className="w-14 h-14 rounded-full border-4 border-orange-200 border-t-orange-600 animate-spin motion-reduce:animate-none"
      />
      <span className="sr-only">กำลังโหลด…</span>
    </div>
  );
}
