import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HabitTypesSection } from "@/components/sections/HabitTypesSection";
import { ScreenshotsSection } from "@/components/sections/ScreenshotsSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { CallToActionSection } from "@/components/sections/CallToActionSection";
import { absoluteUrl, siteConfig } from "@/config/site";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    publisher: { "@type": "Organization", name: siteConfig.developer },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Android",
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/logo.webp"),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Organization", name: siteConfig.developer },
    ...(siteConfig.playStoreUrl ? { downloadUrl: siteConfig.playStoreUrl, installUrl: siteConfig.playStoreUrl } : {}),
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HeroSection />
      <FeaturesSection />
      <HabitTypesSection />
      <ScreenshotsSection />
      <PrivacySection />
      <CallToActionSection />
    </>
  );
}
