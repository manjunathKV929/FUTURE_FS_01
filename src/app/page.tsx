import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkillsSection } from "@/components/SkillsSection";
import { getPublicAssetStatus } from "@/lib/assets";

export default function HomePage() {
  const { profileImageSrc, resumePdfHref } = getPublicAssetStatus();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection profileImageSrc={profileImageSrc} />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection resumePdfHref={resumePdfHref} />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
