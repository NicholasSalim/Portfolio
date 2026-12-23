import { AboutSection } from "@/components/about-section";
import { CertificationsSection } from "@/components/certifications-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectShowcase } from "@/components/project-showcase";
import { ToolsBelt } from "@/components/tools-belt";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <AboutSection />
        <ToolsBelt />
        <ProjectShowcase />
        <CertificationsSection />
        <ContactSection />
      </div>
    </>
  );
}
