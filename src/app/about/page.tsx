import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutStorySection } from "@/components/about/AboutStorySection";
import { AboutPillarsSection } from "@/components/about/AboutPillarsSection";
import { AboutApproachSection } from "@/components/about/AboutApproachSection";
import { AboutTeamSection } from "@/components/about/AboutTeamSection";
import { AboutCtaSection } from "@/components/about/AboutCtaSection";

export const metadata = buildMetadata({
  title:
    "About RichMan Associate | Corporate Advisory & Business Setup Partner in Dubai, UAE",
  description:
    "Meet RichMan Associate — a Dubai-based corporate consultancy built on integrity, confidentiality, and one-on-one founder counsel across the UAE.",
  path: "/about",
  keywords: [
    "About RichMan Associate",
    "Dubai corporate consultancy",
    "UAE business advisory team",
    "RichMan Associate Dubai office",
  ],
});

export default function AboutPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ])
          ),
        }}
      />

      {/* 01. Architectural Plum-Twilight About Hero & Trust Dock */}
      <AboutHeroSection />

      {/* 02. Who We Are — Our Story, Dubai HQ & Mission / Vision Bento */}
      <AboutStorySection />

      {/* 03. Our Core Values — Fluted Dark Luxury Standards Showcase */}
      <AboutPillarsSection />

      {/* 04. Our Culture & Approach — How We Partner With Founders */}
      <AboutApproachSection />

      {/* 05. Leadership & Team — Founders (With Full Profiles) + Core Dubai Desks */}
      <AboutTeamSection />

      {/* 06. Dubai Headquarters & Private Consultation */}
      <AboutCtaSection />
    </div>
  );
}
