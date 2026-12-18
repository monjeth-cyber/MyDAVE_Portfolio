"use client";

import { useSyncExternalStore } from "react";

function subscribeToTheme(callback: () => void): () => void {
  if (typeof document === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver(() => {
    callback();
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme"],
  });

  return () => observer.disconnect();
}

function getThemeSnapshot(): boolean {
  if (typeof document === "undefined") {
    return true;
  }
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot(): boolean {
  return true;
}

export function useIsDarkTheme(): boolean {
  return useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
}

export function ThemeToggle() {
  const handleToggle = () => {
    const html = document.documentElement;
    const willBeDark = !html.classList.contains("dark");

    if (willBeDark) {
      html.classList.add("dark");
      html.setAttribute("data-theme", "dark");
    } else {
      html.classList.remove("dark");
      html.setAttribute("data-theme", "light");
    }

    try {
      localStorage.setItem("mydave-theme", willBeDark ? "dark" : "light");
    } catch {
      // Storage unavailable (private browsing / sandbox)
    }
  };

  return (
    <button
      id="theme-toggle-btn"
      type="button"
      onClick={handleToggle}
      className="p-2.5 rounded-lg bg-[var(--bg-surface)] border hairline-border hover:border-[var(--border-strong)] text-inkMuted hover:text-ink transition-all flex items-center gap-2 text-xs font-mono cursor-pointer"
      aria-label="Toggle dark and light theme"
      title="Switch Theme"
    >
      {/* Sun Icon (shown in dark mode) */}
      <svg
        className="w-4 h-4 hidden dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          strokeLinecap="round"
          d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
        />
      </svg>
      {/* Moon Icon (shown in light mode) */}
      <svg
        className="w-4 h-4 block dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        />
      </svg>
      <span className="hidden sm:dark:inline">DARK</span>
      <span className="hidden sm:inline sm:dark:hidden">LIGHT</span>
    </button>
  );
}
