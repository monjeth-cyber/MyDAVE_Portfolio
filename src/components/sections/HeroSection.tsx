import { HeroIdStage } from "@/components/canvas/HeroIdStage";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface HeroSectionProps {
  readonly portraitUrl: string | null;
}

export function HeroSection({ portraitUrl }: HeroSectionProps) {
  const { identity, heroMetrics } = PORTFOLIO_DATA;

  return (
    <section className="relative border-b hairline-border overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Typography Column (Mobile: First | Tablet: 7 cols | Desktop: 6 cols) */}
          <div className="md:col-span-7 lg:col-span-6 pt-10 pb-4 md:py-16 lg:py-20 z-10">
            {/* Live Availability Signal Pill */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border hairline-border mb-6">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-signal-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-signal)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-signal)]" />
              </span>
              <span
                id="hero-availability"
                className="font-mono text-xs text-inkMuted tracking-tight"
              >
                {identity.availability}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.06] display-tracking text-ink mb-5">
              Crafting tactile,
              <br />
              <span className="text-inkMuted">high-velocity</span> mobile
              <br />
              applications.
            </h1>

            {/* Bio / Positioning Statement */}
            <p
              id="hero-bio"
              className="text-base sm:text-lg text-inkMuted leading-relaxed max-w-xl mb-8"
            >
              {identity.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <span>Explore Mobile Work</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>

              <CopyEmailButton email={identity.email} variant="hero" />
            </div>

            {/* Compact Engineering Telemetry Strip */}
            <div
              id="hero-metrics"
              className="grid grid-cols-3 gap-4 pt-6 border-t hairline-border max-w-lg"
            >
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-mono text-lg sm:text-xl font-semibold text-ink">
                    {metric.value}
                  </div>
                  <div className="font-mono text-[11px] text-inkMuted uppercase tracking-wider mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Hanging ID Stage (Mobile: Below | Tablet: 5 cols | Desktop: 6 cols) */}
          <div className="md:col-span-5 lg:col-span-6 relative">
            <HeroIdStage portraitUrl={portraitUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
