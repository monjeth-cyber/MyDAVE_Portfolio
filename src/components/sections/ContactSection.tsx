"use client";

import { useSyncExternalStore } from "react";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PORTFOLIO_DATA } from "@/data/portfolio";

let currentClockSnapshot = "PH // UTC+8|2026";

function formatClockSnapshot(): string {
  try {
    const now = new Date();
    const phTime = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    return `PH ${phTime} // UTC+8|${now.getFullYear()}`;
  } catch {
    return "PH // UTC+8|2026";
  }
}

function subscribeClock(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const update = () => {
    const next = formatClockSnapshot();
    if (next !== currentClockSnapshot) {
      currentClockSnapshot = next;
      callback();
    }
  };

  const initialTimer = window.setTimeout(update, 0);
  const intervalTimer = window.setInterval(update, 30000);

  return () => {
    window.clearTimeout(initialTimer);
    window.clearInterval(intervalTimer);
  };
}

function getClockSnapshot(): string {
  return currentClockSnapshot;
}

function getClockServerSnapshot(): string {
  return "PH // UTC+8|2026";
}

export function ContactSection() {
  const { identity, socials } = PORTFOLIO_DATA;
  const clockSnapshot = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
  const [localTimeLabel, footerYear] = clockSnapshot.split("|");

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="rounded-2xl bg-[var(--bg-surface)] border hairline-border p-6 sm:p-10 lg:p-14 relative overflow-hidden">
          {/* Subtle Emerald Accent Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--accent-signal)] opacity-[0.07] blur-3xl"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-signal)] mb-3">
                04 // Initiate Transmission
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold display-tracking text-ink mb-4">
                Let&apos;s build your next flagship mobile product.
              </h2>
              <p className="text-sm sm:text-base text-inkMuted max-w-xl leading-relaxed mb-8">
                Whether you need a dedicated mobile architect for a greenfield
                iOS/Android launch, a React Native or Flutter performance audit,
                or a senior product engineer on your team—let&apos;s connect.
              </p>

              {/* One-Click Clipboard Email Box */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg">
                <div className="flex-1 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[var(--bg-canvas)] border hairline-border-strong font-mono text-sm text-ink overflow-hidden">
                  <span id="contact-email-text" className="truncate">
                    {identity.email}
                  </span>
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-signal)] shrink-0">
                    Direct
                  </span>
                </div>

                <CopyEmailButton email={identity.email} variant="contact" />
              </div>
            </div>

            {/* Social & Technical Directory */}
            <div className="lg:col-span-5">
              <div className="p-5 sm:p-6 rounded-xl bg-[var(--bg-canvas)] border hairline-border space-y-3">
                <div className="flex items-center justify-between pb-3 border-b hairline-border">
                  <span className="font-mono text-xs text-inkMuted uppercase tracking-wider">
                    Directory &amp; Links
                  </span>
                  <span
                    id="local-time-badge"
                    className="font-mono text-xs text-[var(--accent-signal)]"
                  >
                    {localTimeLabel}
                  </span>
                </div>
                <div id="social-directory" className="space-y-2">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border-hairline)] transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] text-inkMuted group-hover:text-[var(--accent-signal)] transition-colors">
                          {social.tag}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-ink leading-none">
                            {social.name}
                          </div>
                          <div className="font-mono text-xs text-inkMuted mt-1">
                            {social.handle}
                          </div>
                        </div>
                      </div>
                      <svg
                        className="w-4 h-4 text-inkMuted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M7 7h10v10"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Technical Footer */}
        <footer className="mt-12 pt-8 border-t hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-inkMuted">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-signal)]" />
            <span>
              &copy; <span id="footer-year">{footerYear}</span> {identity.name}{" "}
              &mdash; MyDAVE_Portfolio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Spec v2.0</span>
            <span>&bull;</span>
            <span>R3F + Rapier Physics ID</span>
            <span>&bull;</span>
            <a
              href={identity.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4"
            >
              monjeth-cyber/MyDAVE_Portfolio
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
