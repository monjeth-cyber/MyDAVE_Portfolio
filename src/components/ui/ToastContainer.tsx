"use client";

import { useEffect, useState } from "react";

type ToastType = "success" | "info";

interface ToastPayload {
  id: number;
  message: string;
  type: ToastType;
}

const TOAST_EVENT = "mydave:toast";
let nextToastId = 1;

export function showToast(message: string, type: ToastType = "success"): void {
  if (typeof window === "undefined") return;
  const detail: ToastPayload = {
    id: nextToastId++,
    message,
    type,
  };
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail }));
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`, "success");
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.top = "-9999px";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, tempInput.value.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(tempInput);

    if (copied) {
      showToast(`Copied: ${text}`, "success");
      return true;
    }
  } catch {
    // Fallback toast below
  }

  showToast(`Email: ${text}`, "info");
  return false;
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);

  useEffect(() => {
    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<ToastPayload>;
      const payload = customEvent.detail;
      if (!payload) return;

      setToasts((prev) => [...prev, payload]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== payload.id));
      }, 2600);
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => window.removeEventListener(TOAST_EVENT, handleToast);
  }, []);

  return (
    <div
      id="toast-container"
      className="fixed bottom-5 right-5 z-50 pointer-events-none flex flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[var(--bg-surface)] border hairline-border-strong shadow-xl text-xs sm:text-sm font-mono text-ink"
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              toast.type === "success"
                ? "bg-[var(--accent-signal)]"
                : "bg-amber-500"
            }`}
          />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
