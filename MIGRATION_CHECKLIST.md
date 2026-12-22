# RichMan Associate — WordPress to Next.js Migration & Configuration Checklist

## 1. Legacy WordPress Page URL -> New Next.js Route (301 Permanent Redirects in `next.config.ts`)

| Legacy WordPress URL | New Canonical Route | Status |
| :--- | :--- | :--- |
| `/` | `/` | Migrated (15-section homepage) |
| `/about-us/` | `/about` | Migrated + 301 Redirect |
| `/contact-us/` | `/contact` | Migrated + 301 Redirect |
| `/business-setup/` | `/company-formation` | Migrated + 301 Redirect |
| `/mainland-company-formation-dubai/` | `/company-formation/mainland` | Migrated + 301 Redirect |
| `/freezone-company-formation-dubai/` | `/company-formation/freezone` | Migrated + 301 Redirect |
| `/offshore-company-formation-dubai/` | `/company-formation/offshore` | Migrated + 301 Redirect |
| `/rak-innovation-city-freezone-authorized-partner/` | `/partners/rak-innovation-city` | Migrated + 301 Redirect |
| `/professional-license-in-dubai/` | `/business-licenses/professional` | Migrated + 301 Redirect |
| `/commercial-license-in-dubai/` | `/business-licenses/commercial` | Migrated + 301 Redirect |
| `/industrial-license-in-dubai/` | `/business-licenses/industrial` | Migrated + 301 Redirect |
| `/ecommerce-license-dubai-uae/` | `/business-licenses/ecommerce` | Migrated + 301 Redirect |
| `/general-trading-license-in-uae/` | `/business-licenses/general-trading` | Migrated + 301 Redirect |
| `/consultancy-license-in-dubai/` | `/business-licenses/consultancy` | Migrated + 301 Redirect |
| `/crypto-trading-license-in-dubai/` | `/business-licenses/crypto-trading` | Migrated + 301 Redirect |
| `/accounting-services-in-dubai/` | `/corporate-services/accounting` | Migrated + 301 Redirect |
| `/bookkeeping-services-dubai/` | `/corporate-services/bookkeeping` | Migrated + 301 Redirect |
| `/audit-services-in-dubai/` | `/corporate-services/auditing` | Migrated + 301 Redirect |
| `/corporate-tax-services-in-uae/` | `/corporate-services/corporate-tax` | Migrated + 301 Redirect |
| `/vat-registration-in-uae/` | `/corporate-services/vat-registration` | Migrated + 301 Redirect |
| `/aml-compliance-uae/` | `/corporate-services/aml-compliance` | Migrated + 301 Redirect |
| `/business-bank-account-opening-in-dubai/` | `/business-solutions/bank-account-opening` | Migrated + 301 Redirect |
| `/trademark-registration-in-uae/` | `/business-solutions/trademark-registration` | Migrated + 301 Redirect |
| `/golden-visa-dubai-uae/` | `/business-solutions/golden-visa` | Migrated + 301 Redirect |
| `/uae-tax-calculator/` | `/tax-calculator` | Migrated + 301 Redirect |
| `/blogs/` | `/insights` | Migrated + 301 Redirect |
| `/category/blogs/` | `/insights` | Migrated + 301 Redirect |
| `/category/blogs/:slug` | `/insights/category/:slug` | Migrated + 301 Redirect |
| `/:post-slug/` (all 54 WordPress posts) | `/insights/:post-slug` | Migrated (`src/data/posts.json`) + 301 Redirects |
| `/privacy-policy/` | `/privacy-policy` | Migrated |
| — | `/terms-of-use` | Created |

## 2. Environment Variables for Production Lead Routing

Set the following optional environment variable in your production host (Vercel / Node server) to forward validated consultation form submissions from `/api/consultation` directly into your CRM, Zapier, Make, or HubSpot webhook:

```env
CONSULTATION_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
```
