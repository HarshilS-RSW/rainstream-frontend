/**
 * Search engines may index this deployment only when SITE_INDEXABLE is "true" (the production domain).
 * Unset or anything else (vercel.app, previews, local) sends noindex, so a staging URL is never indexed by accident.
 */
export const siteIndexable = process.env.SITE_INDEXABLE === "true";

export const noindexRobots = "noindex, nofollow";
