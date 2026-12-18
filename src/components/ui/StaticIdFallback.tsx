"use client";

import { useCallback, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export interface StaticIdFallbackProps {
  readonly mode: "css-3d" | "reduced-motion";
  readonly portraitUrl: string | null;
  readonly flipped?: boolean;
  readonly onToggleFlip?: () => void;
}

export function StaticIdFallback({
  mode,
  portraitUrl,
  flipped: controlledFlipped,
  onToggleFlip,
}: StaticIdFallbackProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const isReduced = mode === "reduced-motion";
  const flipped =
    controlledFlipped !== undefined ? controlledFlipped : internalFlipped;
  const { identity } = PORTFOLIO_DATA;
  const showPortrait = Boolean(portraitUrl) && !portraitFailed;

  const handleFlip = () => {
    if (onToggleFlip) {
      onToggleFlip();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isReduced || !cardInnerRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      cardInnerRef.current.style.transform = `rotateY(${nx * 22}deg) rotateX(${
        -ny * 22
      }deg)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = "1";
        glareRef.current.style.setProperty(
          "--glare-x",
          `${(nx + 0.5) * 100}%`
        );
        glareRef.current.style.setProperty(
          "--glare-y",
          `${(ny + 0.5) * 100}%`
        );
      }
    },
    [isReduced]
  );

  const handlePointerLeave = useCallback(() => {
    if (cardInnerRef.current) {
      cardInnerRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  }, []);

  return (
    <div
      id="static-id-fallback"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="absolute inset-0 flex items-center justify-center p-6"
    >
      <div className="fallback-card-perspective w-full max-w-[260px]">
        <div
          ref={cardInnerRef}
          onClick={handleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleFlip();
            }
          }}
          aria-label={`Developer ID Credential for ${identity.name}. Activate to flip card.`}
          className="fallback-card-inner relative rounded-2xl bg-[var(--bg-surface)] border hairline-border-strong shadow-2xl p-5 overflow-hidden cursor-pointer"
        >
          {!isReduced && (
            <div
              ref={glareRef}
              className="fallback-card-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
              aria-hidden="true"
            />
          )}

          {/* Top Lanyard Slot Cutout */}
          <div className="w-12 h-2 rounded-full bg-[var(--bg-canvas)] border hairline-border mx-auto mb-4" />

          {!flipped ? (
            <div id="fallback-front">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-inkMuted">
                  MYDAVE // ID
                </span>
                <span className="font-mono text-[10px] text-[var(--accent-signal)]">
                  VERIFIED
                </span>
              </div>

              {showPortrait && portraitUrl ? (
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[var(--accent-signal)] mx-auto mb-4 bg-[var(--bg-canvas)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portraitUrl}
                    alt={`${identity.name} portrait`}
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-[var(--bg-canvas)] border-2 border-[var(--accent-signal)] flex items-center justify-center mx-auto mb-4 font-sans text-2xl font-bold text-ink">
                  {identity.monogram}
                </div>
              )}

              <div className="text-center mb-4">
                <div className="text-lg font-bold tracking-tight text-ink">
                  {identity.displayName}
                </div>
                <div className="font-mono text-[11px] text-[var(--accent-signal)] mt-0.5">
                  {identity.badgeRole}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--bg-canvas)] border hairline-border text-center font-mono text-[10px] text-inkMuted">
                {identity.badgeClearance}
              </div>
            </div>
          ) : (
            <div
              id="fallback-back"
              className="space-y-2.5 py-2 font-mono text-[11px]"
            >
              <div className="text-[var(--accent-signal)] uppercase">
                Specification // Back
              </div>
              <div className="text-ink">{identity.name}</div>
              <div className="text-inkMuted">{identity.location}</div>
              <div className="text-inkMuted">
                GitHub: {identity.githubHandle}
              </div>
              <div className="text-inkMuted">
                Focus: Offline-First &amp; 120Hz
              </div>
              <div className="pt-3 border-t hairline-border text-[10px] text-inkMuted">
                {identity.badgeSerial}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
