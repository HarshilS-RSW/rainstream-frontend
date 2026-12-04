export type ImageRef = {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
  link?: string;
};

export type ButtonLink = {
  text: string;
  url: string;
};

/** A Contact Form 7 form as rendered by WordPress (`do_shortcode`). */
export type Cf7FormData = { id: number; html: string };

export type FormConfig = {
  formId: number;
  formHash: string;
  cf7Version: string;
  recaptchaSiteKey: string;
  /** Default contact form markup (form 1296), used where a section has no form of its own. */
  html?: string;
};

export type SeoMeta = {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

export type MenuFeature = {
  title: string;
  excerpt: string;
  image: string;
  url: string;
};

export type MenuItem = {
  label: string;
  url: string;
  megaTitle?: string;
  description?: string;
  image?: ImageRef | null;
  footer?: { title: string; description: string; buttonText: string; buttonUrl: string };
  children: Array<{
    label: string;
    url: string;
    icon?: string;
    feature?: MenuFeature | null;
    children: Array<{ label: string; url: string }>;
  }>;
};

export type Chrome = {
  logo: ImageRef | null;
  footerLogo: ImageRef | null;
  primaryButton: ButtonLink;
  secondaryButton: ButtonLink;
  menu: MenuItem[];
  footerMenu: Array<{ title: string; links: Array<{ label: string; url: string }> }>;
  offices: Array<{ country: string; address: string; phone: string; email: string }>;
  /** Theme Settings → Footer → Footer Reviews badge images. */
  footerBadges?: Array<{ url: string; alt: string; link: string }>;
  socials?: Array<{ icon: string; url: string }>;
  copyright: string;
  form: FormConfig;
  quote: { title: string; description: string };
  chatbot?: ChatbotConfig | null;
  quoteModal?: QuoteModalConfig | null;
};

/** Theme Settings → Popup Model: the scroll-triggered quote modal from footer.php (#rswQuoteModal). */
export type QuoteModalConfig = {
  scrollPercent: number;
  dismissMs: number;
  /** Trusted HTML from WordPress (wp_kses_post). */
  title: string;
  logo: string;
  points: Array<{ title: string; description: string; logo: string; icon: string }>;
  badges: Array<{ url: string; logo: string; label: string }>;
};

/** Theme chatbot settings; null when the chatbot is turned off in Theme Settings. */
export type ChatbotConfig = {
  calendlyUrl: string;
  strings: Record<string, string | string[]>;
  sessionMessageLimit: number;
  sessionUserLimit: number;
};

export type Card = {
  title?: string;
  url?: string;
  excerpt?: string;
  image?: ImageRef | null;
  name?: string;
  review?: string;
  platform?: string;
  meta?: string;
  urlText?: string;
  /** Portfolio cards: screenshot shown on hover. */
  hoverImage?: string;
};

export type FeatureItem = {
  title: string;
  description?: string;
  icon?: ImageRef | null;
  label?: string;
  url?: string;
  urlText?: string;
  image?: ImageRef | null;
};

export type Section =
  | {
      type: "hero_home";
      props: {
        eyebrow: string;
        titleBefore: string;
        titleAfter: string;
        slides: Array<{ text: string; description: string; image: ImageRef | null }>;
        buttons: ButtonLink[];
        platforms: ImageRef[];
        background: ImageRef | null;
      };
    }
  | {
      type: "hero_about";
      props: {
        eyebrow: string;
        title: string;
        ctaText: string;
        ctaUrl: string;
        image: ImageRef | null;
      };
    }
  | {
      type: "hero_form";
      props: {
        eyebrow: string;
        title: string;
        highlight?: string;
        description: string;
        formTitle: string;
        cf7?: Cf7FormData | null;
        image?: ImageRef | null;
      };
    }
  | { type: "logo_cloud"; props: { title: string; logos: ImageRef[]; className?: string } }
  | {
      type: "service_groups";
      props: {
        title: string;
        description: string;
        groups: Array<{
          title: string;
          description: string;
          icon: ImageRef | null;
          url: string;
          urlTitle: string;
          links: string[];
        }>;
      };
    }
  | {
      type: "industry_band";
      props: { title: string; description: string; cards: Card[] };
    }
  | {
      type: "stats_band";
      props: {
        title: string;
        description: string;
        cards: Array<{ logo: ImageRef | null; rating: string; count: string; label: string; url: string }>;
        stats: Array<{ value: string; label: string; notation?: string }>;
        actions?: Array<{ name: string; url: string; className: string; icon: string }>;
        media?: ImageRef | null;
        video?: string;
        linkText?: string;
        linkUrl?: string;
      };
    }
  | {
      type: "testimonials";
      props: { title: string; description: string; items: Card[] };
    }
  | {
      type: "process_steps";
      props: {
        title: string;
        description: string;
        steps: Array<{ step: string; label: string; description: string }>;
        startText?: string;
        startUrl?: string;
        designTitle?: string;
        endText?: string;
        endUrl?: string;
      };
    }
  | {
      type: "innovative_band";
      props: { title: string; description: string; linkText?: string; linkUrl?: string; image?: ImageRef | null };
    }
  | {
      type: "split_band";
      props: {
        eyebrow?: string;
        title: string;
        description: string;
        image?: ImageRef | null;
        buttons?: ButtonLink[];
      };
    }
  | { type: "tech_logos"; props: { items: Array<{ name: string; image: ImageRef | null }> } }
  | {
      type: "portfolio_cards";
      props: { eyebrow: string; title: string; ctaText: string; ctaUrl: string; items: Card[] };
    }
  | {
      type: "author_profile";
      props: {
        name: string;
        designation: string;
        avatar: string;
        linkedin: string;
        expertise: string[];
        bio: string;
        url: string;
        perPage: number;
        /** Newest first. `comments` drives the "Popular" sort. */
        items: Array<Card & { comments: number; timestamp: number }>;
      };
    }
  | {
      type: "portfolio_archive";
      props: {
        eyebrow: string;
        title: string;
        ctaText: string;
        ctaUrl: string;
        image: ImageRef | null;
        perPage: number;
        categories: Array<{ slug: string; name: string }>;
        items: Array<{ title: string; url: string; image: ImageRef | null; categories: string[]; hoverImage?: string }>;
      };
    }
  | {
      type: "blog_cards";
      /**
       * `stacked`: the AI templates' layout, with the button below the slider instead of inside it.
       * `below`: button after the slider but still inside `.post-section-content` (MCP, hiring).
       * `selected`: hand-picked posts, which the theme renders with display_selected_blogs() markup.
       */
      props: {
        title: string;
        titleClass?: string;
        ctaText: string;
        ctaUrl: string;
        items: Card[];
        layout?: "stacked" | "below";
        selected?: boolean;
        /** Heading tag of the "Category | date" line; single-portfolio.php uses h4. */
        metaTag?: "h4" | "h5";
      };
    }
  | {
      /** Markup rendered by a theme template (single.php, sub-service templates), with plugin stylesheets it needs. */
      type: "theme_html";
      /** wrapper: class of the template's own wrapper element; "" when the markup was inside the template's <main>. */
      props: { html: string; styles?: string[]; wrapper?: string };
    }
  | { type: "portfolio_detail"; props: PortfolioDetail }
  | {
      type: "cta_banner";
      props: {
        heading: string;
        description: string;
        image: ImageRef | null;
        primaryText: string;
        primaryUrl: string;
        secondaryText: string;
        secondaryUrl: string;
      };
    }
  | {
      type: "listing";
      props: {
        variant: "blog" | "ppc" | "seo" | "sitemap" | "thank_you" | "legal";
        title?: string;
        description?: string;
        html?: string;
        ctaText?: string;
        linkText?: string;
        linkUrl?: string;
        eyebrow?: string;
        email?: string;
        featured?: Card | null;
        items?: Card[];
        categories?: Array<{ name: string; slug: string }>;
        groups?: Array<{ title: string; rows?: Array<{ name?: string; title?: string; url?: string; cells?: string[]; pages?: Array<{ title: string; url: string }> }> }>;
        socials?: Array<{ icon?: string; url?: string }>;
        cf7?: Cf7FormData | null;
      };
    }
  | { type: "faq"; props: { title: string; description: string; items: Array<{ question: string; answer: string }> } }
  | {
      type: "featured_project";
      props: {
        title: string;
        description: string;
        logo: ImageRef | null;
        image: ImageRef | null;
        intro: string;
        overviewTitle: string;
        overview: string;
        urlText: string;
        url: string;
      };
    }
  | {
      type: "split_services";
      props: { eyebrow: string; title: string; items: FeatureItem[] };
    }
  | {
      type: "feature_grid";
      props: {
        surface?: "dark";
        title: string;
        description?: string;
        items: FeatureItem[];
        linkText?: string;
        linkUrl?: string;
      };
    }
  | {
      type: "comparison_table";
      props: {
        title: string;
        description: string;
        headers: string[];
        rows: Array<{ feature: string; left: string; right: string }>;
      };
    }
  | {
      type: "contact_split";
      props: {
        eyebrow: string;
        title: string;
        description: string;
        phones: Array<{ label: string; value: string }>;
        emails: string[];
      };
    }
  | {
      type: "office_map";
      props: {
        offices: Array<{
          name: string;
          address: string;
          email: string;
          phone: string;
          map: string;
          image: ImageRef | null;
        }>;
      };
    }
  | { type: "company_block"; props: { variant: string; [key: string]: unknown } }
  | { type: "theme_block"; props: { variant: string; [key: string]: unknown } }
  /** ACF layout with no hand-written mapper; `layout` is the ACF layout name, `props` are its raw fields. */
  | { type: "generic"; layout: string; props: Record<string, unknown> };

type PortfolioBand = { eyebrow?: string; title?: string; buttonText?: string; buttonUrl?: string };

/** single-portfolio.php fields, built by rsw-headless includes/singles.php. */
export type PortfolioDetail = {
  title?: string;
  description?: string;
  ctaText?: string;
  ctaUrl?: string;
  introImage?: string;
  agile?: { eyebrow?: string; title?: string; descriptionOne?: string; descriptionTwo?: string; steps?: Array<{ image?: string; title?: string }> } | null;
  technology?: { title?: string; items?: Array<{ title?: string; icon?: string }> } | null;
  insights?: Array<{
    kind: "overview" | "challenges" | "solutions" | "results";
    list?: boolean;
    detailsHtml?: string;
    points?: Array<{ title?: string; text?: string; html?: string }>;
  }>;
  coreFeatures?: { title?: string; description?: string; items?: Array<{ icon?: string; title?: string; description?: string }> } | null;
  proposal?: PortfolioBand | null;
  cta?: PortfolioBand | null;
};

export type PageModel = {
  id: number;
  slug: string;
  title: string;
  template: string;
  /** Theme stylesheet set WordPress loads for this page; "legacy" pages also get public/theme/legacy.css. */
  cssStack?: "v2" | "legacy";
  /** WordPress prints the scroll quote modal on this page (rsw_popup_should_show). */
  quoteModal?: boolean;
  seo: SeoMeta;
  form: FormConfig;
  sections: Section[];
};
