"use client";

import { useState } from "react";
import { copyTextToClipboard } from "./ToastContainer";

interface CopyEmailButtonProps {
  readonly email: string;
  readonly variant?: "hero" | "contact";
}

export function CopyEmailButton({
  email,
  variant = "hero",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyTextToClipboard(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (variant === "contact") {
    return (
      <button
        id="contact-copy-btn"
        type="button"
        onClick={handleCopy}
        className="px-5 py-3 rounded-xl bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span>{copied ? "Copied!" : "Copy Email"}</span>
      </button>
    );
  }

  return (
    <button
      id="hero-copy-email"
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-surface)] border hairline-border-strong text-ink text-sm font-medium hover:border-[var(--accent-signal)] active:scale-[0.98] transition-all cursor-pointer"
    >
      <svg
        className="w-4 h-4 text-[var(--accent-signal)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      <span>{copied ? "Copied!" : "Copy Email"}</span>
    </button>
  );
}
