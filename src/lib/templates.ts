import type { PageModel } from "@/types/content";

export type PageRenderer = "home" | "about" | "company" | "listing" | "portfolio" | "single" | "menu";

/**
 * WordPress template file -> renderer. Templates not listed render with the shared menu theme,
 * which covers sub-service, AI, MCP, industry, health-care, case-study, contact and the services archive.
 */
const rendererByTemplate: Record<string, PageRenderer> = {
  "templates/template-home.php": "home",
  "templates/template-about-us.php": "about",
  "templates/template-career.php": "company",
  "templates/template-employee-speaks.php": "company",
  "templates/template-engagement-model.php": "company",
  "templates/template-life-at-rainstream.php": "company",
  "templates/template-hiring.php": "company",
  "archive-testimonials.php": "company",
  "archive-portfolio.php": "portfolio",
  "single.php": "single",
  "single-portfolio.php": "single",
  "author.php": "single",
};

export function rendererFor(page: PageModel): PageRenderer {
  if (page.sections.length > 0 && page.sections.every((section) => section.type === "listing")) {
    return "listing";
  }
  return rendererByTemplate[page.template] ?? "menu";
}
