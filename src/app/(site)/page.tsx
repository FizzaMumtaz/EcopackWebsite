import type { Metadata } from 'next';
import { BuyerPaths } from '@/components/home/BuyerPaths';
import { Hero } from '@/components/home/Hero';
import { IndustriesGrid } from '@/components/home/IndustriesGrid';
import { ManufacturingProcess } from '@/components/home/ManufacturingProcess';
import { ProductsShowcase } from '@/components/home/ProductsShowcase';
import { QualitySection } from '@/components/home/QualitySection';
import { StatsBar } from '@/components/home/StatsBar';
import { SustainabilitySection } from '@/components/home/SustainabilitySection';
import { TrustFootprint } from '@/components/home/TrustFootprint';
import { FaqSection } from '@/components/sections/FaqSection';
import { QuoteCta } from '@/components/sections/QuoteCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { NavLink } from '@/components/ui/NavLink';
import { FINAL_CTA, HOME_FAQS, HOME_META } from '@/content/home';
import { ROUTES } from '@/content/routes';
import { pageMetadata } from '@/lib/metadata';
import { homepageJsonLd } from '@/lib/schema/home';

export const metadata: Metadata = pageMetadata({
  title: HOME_META.title,
  absoluteTitle: true,
  description: HOME_META.description,
  path: '/',
});

/**
 * Journey: Discover (hero, stats) → Understand (products, industries, paths) →
 * Evaluate (process, quality) → Trust (customers, footprint, sustainability, FAQ) → Enquire (CTA).
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageJsonLd()} />
      <Hero />
      <StatsBar />
      <ProductsShowcase />
      <IndustriesGrid />
      <BuyerPaths />
      <ManufacturingProcess />
      <QualitySection />
      <TrustFootprint />
      <SustainabilitySection />
      <FaqSection
        id="faq-title"
        eyebrow="FAQs"
        title="PET bottles and preforms: common questions"
        intro="Quick answers for buyers, procurement teams and engineers."
        faqs={HOME_FAQS}
        aside={
          <NavLink
            href={ROUTES.faqs}
            className="mt-6 inline-flex font-semibold text-brand-700 hover:text-brand-600"
          >
            See all FAQs
          </NavLink>
        }
      />
      <QuoteCta {...FINAL_CTA} />
    </>
  );
}
