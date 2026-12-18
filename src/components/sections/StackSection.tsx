import { RevealBlock } from "@/components/motion/RevealBlock";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function StackSection() {
  const { capabilities, experience, sloBenchmarks } = PORTFOLIO_DATA;

  return (
    <section id="stack" className="py-16 sm:py-24 border-b hairline-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Capability Matrix */}
        <RevealBlock className="mb-16 sm:mb-24">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-signal)] mb-2">
              02 // Technical Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold display-tracking text-ink">
              Mobile Engineering Matrix
            </h2>
            <p className="text-sm sm:text-base text-inkMuted mt-2 max-w-2xl">
              Full-lifecycle mobile craftsmanship spanning native UI frameworks,
              hardware sensor integrations, local-first storage, and automated
              store release pipelines.
            </p>
          </div>

          <div
            id="capabilities-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {capabilities.map((cap) => (
              <article
                key={cap.index}
                className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border hairline-border hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-[var(--accent-signal)]">
                      {cap.index}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)]" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink mb-2 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-inkMuted leading-relaxed mb-5">
                    {cap.description}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-4 border-t hairline-border">
                  {cap.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-xs text-inkMuted flex items-center gap-2"
                    >
                      <span className="text-[var(--accent-signal)]">
                        &rsaquo;
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </RevealBlock>

        {/* Experience Timeline */}
        <RevealBlock
          id="experience"
          className="pt-12 border-t hairline-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-signal)] mb-2">
                03 // Career Ledger
              </p>
              <h2 className="text-3xl font-semibold display-tracking text-ink">
                Experience &amp; Impact
              </h2>
              <p className="text-sm text-inkMuted mt-3 leading-relaxed">
                Shipping reliable consumer and enterprise mobile software from
                initial architectural blueprints to App Store and Google Play
                scale.
              </p>

              {/* Architecture Spec Card */}
              <div className="mt-6 p-4 rounded-xl bg-[var(--bg-surface)] border hairline-border">
                <div className="flex items-center justify-between text-xs font-mono text-inkMuted mb-2">
                  <span>SLO BENCHMARKS</span>
                  <span className="text-[var(--accent-signal)]">ENFORCED</span>
                </div>
                <div className="space-y-1.5 text-xs font-mono">
                  {sloBenchmarks.map((slo) => (
                    <div key={slo.label} className="flex justify-between">
                      <span className="text-inkMuted">{slo.label}</span>
                      <span className="text-ink">{slo.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="experience-list" className="lg:col-span-8 space-y-5">
              {experience.map((item) => (
                <article
                  key={`${item.period}-${item.role}`}
                  className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border hairline-border hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-ink tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm text-inkMuted">
                        {item.organization} &middot; {item.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border hairline-border text-inkMuted self-start sm:self-auto shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-inkMuted leading-relaxed mb-4">
                    {item.summary}
                  </p>
                  <ul className="space-y-2">
                    {item.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="text-xs sm:text-sm text-ink flex items-start gap-2.5"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-signal)] shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
