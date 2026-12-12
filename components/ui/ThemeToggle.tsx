'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

// The inline script in views/site-shell.tsx sets <html data-theme> before first paint.
// This component reads that attribute and writes the visitor's explicit choice.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
// The server cannot know the theme; null renders a neutral button until hydration completes.
const getServerTheme = (): Theme | null => null;

export interface ThemeToggleLabels {
  toDark: string;
  toLight: string;
  darkTitle: string;
  lightTitle: string;
}

export default function ThemeToggle({ labels, className = '' }: { labels: ThemeToggleLabels; className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this page view.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === 'dark' ? labels.toDark : labels.toLight}
      title={next === 'dark' ? labels.darkTitle : labels.lightTitle}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:bg-brand-soft hover:text-brand ${className}`}
    >
      {theme === null ? (
        <span className="h-5 w-5" aria-hidden="true" />
      ) : theme === 'dark' ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
