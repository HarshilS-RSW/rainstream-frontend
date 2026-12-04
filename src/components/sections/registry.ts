import type { ComponentType } from "react";

export type GenericSectionProps = { props: Record<string, unknown> };

/**
 * ACF layout name -> component, for layouts the plugin sends as generic sections.
 * Adding a new ACF layout: create the component, then add one line here. No WordPress change is needed.
 */
export const genericSections: Record<string, ComponentType<GenericSectionProps>> = {};
