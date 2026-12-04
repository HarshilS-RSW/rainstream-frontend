import { genericSections } from "@/components/sections/registry";
import type { Section } from "@/types/content";

export function GenericSection({ section }: { section: Extract<Section, { type: "generic" }> }) {
  const Component = genericSections[section.layout];
  if (!Component) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`No component registered for ACF layout "${section.layout}"`);
    }
    return null;
  }
  return <Component props={section.props} />;
}
