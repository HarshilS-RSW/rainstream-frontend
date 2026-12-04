import {
  CardGrid,
  ComparisonTable,
  ContactSplit,
  CtaBanner,
  FaqAccordion,
  FeatureGrid,
  FeaturedProject,
  HeroAbout,
  HeroForm,
  IndustryBand,
  InnovativeBand,
  LogoCloud,
  OfficeMap,
  ProcessSteps,
  SplitBand,
  StatsBand,
  TechLogos,
  Testimonials,
} from "@/components/sections/ContentSections";
import { HeroHome } from "@/components/sections/HeroHome";
import { ServiceGroups } from "@/components/sections/ServiceGroups";
import type { FormConfig, Section } from "@/types/content";

export function SectionSwitch({ section, form }: { section: Section; form: FormConfig }) {
  switch (section.type) {
    case "hero_home":
      return <HeroHome props={section.props} />;
    case "hero_about":
      return <HeroAbout props={section.props} />;
    case "hero_form":
      return <HeroForm props={section.props} form={form} />;
    case "logo_cloud":
      return <LogoCloud props={section.props} />;
    case "service_groups":
      return <ServiceGroups props={section.props} />;
    case "industry_band":
      return <IndustryBand props={section.props} />;
    case "stats_band":
      return <StatsBand props={section.props} />;
    case "testimonials":
      return <Testimonials props={section.props} />;
    case "process_steps":
      return <ProcessSteps props={section.props} />;
    case "split_band":
      return <SplitBand props={section.props} />;
    case "innovative_band":
      return <InnovativeBand props={section.props} />;
    case "tech_logos":
      return <TechLogos props={section.props} />;
    case "portfolio_cards":
      return <CardGrid {...section.props} />;
    case "blog_cards":
      return <CardGrid title={section.props.title} ctaText={section.props.ctaText} ctaUrl={section.props.ctaUrl} items={section.props.items} />;
    case "cta_banner":
      return <CtaBanner props={section.props} />;
    case "faq":
      return <FaqAccordion props={section.props} />;
    case "featured_project":
      return <FeaturedProject props={section.props} />;
    case "feature_grid":
      return <FeatureGrid props={section.props} />;
    case "split_services":
      return <FeatureGrid props={{ title: section.props.title, description: section.props.eyebrow, items: section.props.items }} />;
    case "comparison_table":
      return <ComparisonTable props={section.props} />;
    case "contact_split":
      return <ContactSplit props={section.props} form={form} />;
    case "office_map":
      return <OfficeMap props={section.props} />;
    default:
      return null;
  }
}

export function PageSections({ sections, form }: { sections: Section[]; form: FormConfig }) {
  return (
    <>
      {sections.map((section, index) => (
        <SectionSwitch key={`${section.type}-${index}`} section={section} form={form} />
      ))}
    </>
  );
}
