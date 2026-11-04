import { CompanyOverview } from "@/components/seo/CompanyOverview";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageGraph } from "@/lib/seo";
import { companyDescription, homeTitle } from "@/lib/site";
import { CampaignBanner } from "@/components/campaigns/CampaignBanner";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { NvidiaFeatures } from "@/components/hero/NvidiaFeatures";
import { PlatformsSection } from "@/components/platforms/PlatformsSection";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { ArchitectureSection } from "@/components/architecture/ArchitectureSection";
import { OperationsSection } from "@/components/operations/OperationsSection";
import { CaseStudiesSection } from "@/components/casestudies/CaseStudiesSection";
import { StackSection } from "@/components/stack/StackSection";
import { CTASection } from "@/components/cta/CTASection";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
      <JsonLd data={pageGraph("/", homeTitle, companyDescription)} />
      <Hero />
      <CompanyOverview />
      <CampaignBanner location="section" />
      <NvidiaFeatures />
      <PlatformsSection />
      <CapabilitiesSection />
      <ArchitectureSection />
      <OperationsSection />
      <CaseStudiesSection />
      <StackSection />
      <CTASection />
      </main>
      <Footer />
    </div>
  );
}