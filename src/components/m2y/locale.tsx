"use client";

import * as React from "react";
import { type Bilingual, type Locale } from "./content";

/**
 * Lightweight bilingual runtime for the brand portal: AR-first (default,
 * matches the SSR shell lang="ar" dir="rtl"), persisted in localStorage,
 * and flips <html lang/dir> — no routing change, no next-intl rewrite,
 * fully compatible with the standalone/Caddy deployment.
 *
 * Locale is EXTERNAL state (localStorage) read via useSyncExternalStore:
 * the server snapshot is always "ar" (no hydration mismatch) and the client
 * snapshot re-reads after hydration — no synchronous setState in effects.
 */

const STORAGE_KEY = "m2y-locale";
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Locale {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

function getServerSnapshot(): Locale {
  return "ar";
}

interface M2yLocaleContext {
  locale: Locale;
  toggle: () => void;
  t: (value: Bilingual) => string;
}

const M2yLocaleContext = React.createContext<M2yLocaleContext | null>(null);

export function M2yLocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const toggle = React.useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, getSnapshot() === "ar" ? "en" : "ar");
    } catch {
      // private mode — in-memory only
    }
    notify();
  }, []);

  const t = React.useCallback((value: Bilingual) => value[locale], [locale]);

  return <M2yLocaleContext.Provider value={{ locale, toggle, t }}>{children}</M2yLocaleContext.Provider>;
}

export function useM2yLocale(): M2yLocaleContext {
  const context = React.useContext(M2yLocaleContext);
  if (!context) throw new Error("useM2yLocale must be used inside M2yLocaleProvider");
  return context;
}

/** English terms/URLs/numbers stay visually isolated inside Arabic prose. */
export function Ltr({ children }: { children: React.ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}
