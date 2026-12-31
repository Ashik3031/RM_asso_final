import type { NextConfig } from "next";
import posts from "./src/data/posts.json";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "richmanassociate.ae",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    const legacyPageRedirects = [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about/co-founder", destination: "/about/rogin-tom-roy", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/business-setup", destination: "/company-formation", permanent: true },
      { source: "/mainland-company-formation-dubai", destination: "/company-formation/mainland", permanent: true },
      { source: "/freezone-company-formation-dubai", destination: "/company-formation/freezone", permanent: true },
      { source: "/offshore-company-formation-dubai", destination: "/company-formation/offshore", permanent: true },
      { source: "/professional-license-in-dubai", destination: "/business-licenses/professional", permanent: true },
      { source: "/commercial-license-in-dubai", destination: "/business-licenses/commercial", permanent: true },
      { source: "/industrial-license-in-dubai", destination: "/business-licenses/industrial", permanent: true },
      { source: "/ecommerce-license-dubai-uae", destination: "/business-licenses/ecommerce", permanent: true },
      { source: "/general-trading-license-in-uae", destination: "/business-licenses/general-trading", permanent: true },
      { source: "/consultancy-license-in-dubai", destination: "/business-licenses/consultancy", permanent: true },
      { source: "/crypto-trading-license-in-dubai", destination: "/business-licenses/crypto-trading", permanent: true },
      { source: "/rak-innovation-city-freezone-authorized-partner", destination: "/partners/rak-innovation-city", permanent: true },
      { source: "/accounting-services-in-dubai", destination: "/corporate-services/accounting", permanent: true },
      { source: "/bookkeeping-services-dubai", destination: "/corporate-services/bookkeeping", permanent: true },
      { source: "/audit-services-in-dubai", destination: "/corporate-services/auditing", permanent: true },
      { source: "/corporate-tax-services-in-uae", destination: "/corporate-services/corporate-tax", permanent: true },
      { source: "/vat-registration-in-uae", destination: "/corporate-services/vat-registration", permanent: true },
      { source: "/aml-compliance-uae", destination: "/corporate-services/aml-compliance", permanent: true },
      { source: "/business-bank-account-opening-in-dubai", destination: "/business-solutions/bank-account-opening", permanent: true },
      { source: "/trademark-registration-in-uae", destination: "/business-solutions/trademark-registration", permanent: true },
      { source: "/golden-visa-dubai-uae", destination: "/business-solutions/golden-visa", permanent: true },
      { source: "/uae-tax-calculator", destination: "/tax-calculator", permanent: true },
      { source: "/blogs", destination: "/insights", permanent: true },
      { source: "/category/blogs", destination: "/insights", permanent: true },
      { source: "/category/blogs/:slug", destination: "/insights/category/:slug", permanent: true },
      { source: "/category/:slug", destination: "/insights/category/:slug", permanent: true },
    ];

    const legacyPostRedirects = (posts as { slug: string }[]).map((p) => ({
      source: `/${p.slug}`,
      destination: `/insights/${p.slug}`,
      permanent: true,
    }));

    return [...legacyPageRedirects, ...legacyPostRedirects];
  },
};

export default nextConfig;
