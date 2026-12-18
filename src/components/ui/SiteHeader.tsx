"use client";

import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#work", label: "Selected Work" },
  { href: "#stack", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-nav border-b hairline-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Monogram */}
        <a
          href="#top"
          className="flex items-center gap-3 group"
          aria-label="Bondave Monton Home"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border hairline-border-strong flex items-center justify-center font-mono text-xs font-semibold tracking-tight group-hover:border-[var(--accent-signal)] transition-colors">
            BM
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight leading-none">
              MyDAVE<span className="text-[var(--accent-signal)]">_</span>
            </span>
            <span className="font-mono text-[10px] text-inkMuted uppercase tracking-widest mt-0.5">
              v2.0 // Mobile
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-lg text-sm text-inkMuted hover:text-ink hover:bg-[var(--bg-surface-elevated)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Theme Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <span>Get in Touch</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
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

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg bg-[var(--bg-surface)] border hairline-border text-ink cursor-pointer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t hairline-border bg-[var(--bg-canvas)] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-ink hover:bg-[var(--bg-surface)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
