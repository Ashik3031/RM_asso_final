import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { HeroSection } from "@/components/home/HeroSection";
import { WorkWithSection } from "@/components/home/WorkWithSection";
import WhyDubaiSection from "@/components/home/WhyDubaiSection";
import CompanyFormationSection from "@/components/home/CompanyFormationSection";
import { JurisdictionComparisonSection } from "@/components/home/JurisdictionComparisonSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import { SetupCostCalculatorSection } from "@/components/home/SetupCostCalculatorSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { AccountingPackagesSection } from "@/components/home/AccountingPackagesSection";
import { ClientSuccessStoriesSection } from "@/components/home/ClientSuccessStoriesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InsightsPreviewSection } from "@/components/home/InsightsPreviewSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeConsultationSection } from "@/components/home/HomeConsultationSection";

export const metadata = buildMetadata({
  title:
    "Business Setup in Dubai – Company Formation Services in UAE | RichMan Associate",
  description:
    "Accredited business setup consultants in Dubai providing Mainland, Free Zone, and Offshore company formation, visas, corporate banking, IFRS accounting, and Corporate Tax advisory.",
  path: "/",
  keywords: [
    "Business setup in Dubai",
    "Company formation services in UAE",
    "Mainland company formation Dubai",
    "Freezone company formation Dubai",
    "Business setup cost calculator Dubai",
    "Accounting services Dubai",
    "Corporate tax services UAE",
  ],
});

export default function HomePage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(HOMEPAGE_FAQS)),
        }}
      />
      {/* 01. Hero Section (Architectural Portal Showcase) */}
      <HeroSection />
      {/* 02. UAE Government Bodies & Free Zones We Work With */}
      <WorkWithSection />
      {/* 03. Why Set Up a Business in Dubai (3 Macro Metrics + 5 Strategic Advantages Bento) */}
      <WhyDubaiSection />
      {/* 03. Choose the Right Business Setup in Dubai (Free Zone, Mainland, Offshore) */}
      <CompanyFormationSection />
      {/* 04. Side-by-Side Comparison Matrix (Collapsible Dropdown) */}
      <JurisdictionComparisonSection />

      {/* 05. 6 Steps to Set Up a Business in Dubai (Interactive Stepper) */}
      <HowItWorksSection />
      {/* 06. Interactive Business Setup Cost Calculator */}
      <SetupCostCalculatorSection />
      {/* 07. Complete Business Solutions for the UAE Market */}
      <CoreServicesSection />

      {/* 09. Setup Packages & Limited Time Offer */}
      <AccountingPackagesSection />
      {/* 10. Client Success Stories (Apple-Style Interactive Showcase) */}
      <ClientSuccessStoriesSection />
      {/* 11. Verified Google Reviews */}
      <TestimonialsSection />
      {/* 08. Partner Companies & UAE Ecosystem */}
      <PartnersSection />
      {/* 10. Insights & Updates */}
      <InsightsPreviewSection />
      {/* 11. Frequently Asked Questions */}
      <FaqSection />
      {/* 12. Final Conversion CTA: Ready to Establish Your Business in Dubai? */}
      <HomeConsultationSection />
    </div>
  );
}
