"use client";

import dynamic from "next/dynamic";
import { StaticIdFallback } from "@/components/ui/StaticIdFallback";

interface HeroIdStageProps {
  readonly portraitUrl: string | null;
}

function StageLoadingSkeleton({
  portraitUrl,
}: {
  readonly portraitUrl: string | null;
}) {
  return (
    <div
      className="id-stage-container relative w-full rounded-2xl md:rounded-none md:border-l hairline-border overflow-hidden bg-gradient-to-b from-[var(--bg-surface)]/40 via-transparent to-transparent"
      role="region"
      aria-label="Loading Interactive 3D Developer ID Badge"
    >
      <div
        className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1.5 rounded-b-full bg-[var(--border-strong)] z-10 pointer-events-none"
        aria-hidden="true"
      />
      <StaticIdFallback mode="reduced-motion" portraitUrl={portraitUrl} />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-20">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg glass-nav border hairline-border text-[11px] font-mono text-inkMuted">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-signal)]" />
          <span>Initializing 3D physics...</span>
        </div>
      </div>
    </div>
  );
}

const DynamicHangingIdCanvas = dynamic(
  () => import("./HangingIdCanvas").then((mod) => mod.HangingIdCanvas),
  {
    ssr: false,
    loading: () => <StageLoadingSkeleton portraitUrl={null} />,
  }
);

export function HeroIdStage({ portraitUrl }: HeroIdStageProps) {
  return <DynamicHangingIdCanvas portraitUrl={portraitUrl} />;
}
