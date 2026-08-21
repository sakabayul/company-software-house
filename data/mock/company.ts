import type { CompanyProfile } from "@/models/company"

export const company: CompanyProfile = {
  id: "company-northstar-digital",
  name: "Northstar Digital",
  legalName: "Northstar Digital Studio",
  tagline: "We build digital products that help businesses grow.",
  description: "Northstar Digital partners with ambitious teams to design and build useful, resilient digital products.",
  shortDescription: "A product-minded software house for ambitious teams.",
  logo: { url: "/brand/logo.svg", alt: "Northstar Digital" },
  contact: {
    email: "hello@northstar.example.com",
    whatsapp: "+62 812 0000 0000",
    address: "Jakarta, Indonesia",
    customerServiceHours: "Monday-Friday, 09:00-17:00 WIB",
  },
  socialLinks: [
    { platform: "LinkedIn", label: "Follow us on LinkedIn", href: "https://www.linkedin.com" },
    { platform: "Instagram", label: "Follow us on Instagram", href: "https://www.instagram.com" },
  ],
  stats: [
    { label: "Products shipped", value: "40+" },
    { label: "Years building", value: "8" },
    { label: "Client retention", value: "92%" },
  ],
  workingPrinciples: [
    { id: "principle-clarity", title: "Clarity", description: "We define problems before building solutions." },
    { id: "principle-quality", title: "Quality", description: "We care about maintainability and reliability." },
    { id: "principle-transparency", title: "Transparency", description: "We communicate progress and trade-offs clearly." },
    { id: "principle-impact", title: "Impact", description: "We focus on business outcomes, not features alone." },
  ],
  foundedYear: 2018,
  location: "Jakarta, Indonesia",
  metadata: {
    title: "Northstar Digital | Digital Products That Help Businesses Grow",
    description: "A product-minded software house for ambitious teams.",
    keywords: ["software house", "digital product", "web application"],
  },
}
