import fs from "node:fs";
import path from "node:path";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { StackSection } from "@/components/sections/StackSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function resolvePortraitUrl(): string | null {
  const relativePath = PORTFOLIO_DATA.identity.idPortraitPath.replace(
    /^\/+/,
    ""
  );
  const fullPath = path.join(process.cwd(), "public", relativePath);
  return fs.existsSync(fullPath) ? PORTFOLIO_DATA.identity.idPortraitPath : null;
}

export default function HomePage() {
  const portraitUrl = resolvePortraitUrl();

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="top" className="pt-16">
        <HeroSection portraitUrl={portraitUrl} />
        <WorkSection />
        <StackSection />
        <ContactSection />
      </main>
      <ToastContainer />
    </>
  );
}
