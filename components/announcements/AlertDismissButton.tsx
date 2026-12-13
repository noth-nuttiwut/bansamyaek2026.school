'use client';

import { X } from 'lucide-react';
import { DISMISSED_KEY, MAX_DISMISSED } from './alertDismissal';

/** Hides one informational notice and remembers it on this device. */
export default function AlertDismissButton({ id, label }: { id: string; label: string }) {
  const dismiss = () => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(DISMISSED_KEY) ?? '[]');
      const ids = Array.isArray(saved) ? saved.filter((x): x is string => typeof x === 'string' && x !== id) : [];
      localStorage.setItem(DISMISSED_KEY, JSON.stringify([...ids, id].slice(-MAX_DISMISSED)));
    } catch {
      // Storage unavailable (private mode): hide for this page view only.
    }
    const style = document.createElement('style');
    style.textContent = `[data-alert-id="${id.replace(/[^\w-]/g, '')}"]{display:none}`;
    document.head.appendChild(style);
    // Keep keyboard focus in the page: move it to the main content.
    document.getElementById('main-content')?.focus();
  };

  return (
    <button
      type="button"
      onClick={dismiss}
      aria-label={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface-raised hover:text-fg"
    >
      <X className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
