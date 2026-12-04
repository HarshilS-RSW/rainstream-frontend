import { QuoteModal } from "@/components/layout/QuoteModal";
import { AboutTheme } from "@/components/sections/AboutTheme";
import { AuthorProfile } from "@/components/sections/AuthorProfile";
import { CompanyTheme } from "@/components/sections/CompanyTheme";
import { Blog, HomeTheme, Portfolio } from "@/components/sections/HomeTheme";
import { MenuTheme } from "@/components/sections/MenuTheme";
import { PortfolioArchive } from "@/components/sections/PortfolioArchive";
import { PortfolioDetail } from "@/components/sections/PortfolioDetail";
import { SitePages } from "@/components/sections/SitePages";
import { ThemeHtml } from "@/components/sections/ThemeHtml";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { rendererFor } from "@/lib/templates";
import { getChrome } from "@/lib/wordpress/pages/get-page";
import type { PageModel } from "@/types/content";

export function PageView({ page }: { page: PageModel }) {
  const modal = page.quoteModal ? <PageQuoteModal key={page.id} /> : null;
  if (page.cssStack !== "legacy") {
    return (
      <>
        <PageBody page={page} />
        {modal}
      </>
    );
  }
  return (
    <div className="rsw-legacy">
      <link rel="stylesheet" href="/theme/legacy.css" precedence="rsw-legacy" />
      <PageBody page={page} />
      {modal}
    </div>
  );
}

async function PageQuoteModal() {
  const chrome = await getChrome();
  return chrome.quoteModal ? <QuoteModal config={chrome.quoteModal} form={chrome.form} /> : null;
}

function PageBody({ page }: { page: PageModel }) {
  const { sections, form } = page;
  switch (rendererFor(page)) {
    case "home":
      return (
        <>
          <FaqJsonLd sections={sections} />
          <HomeTheme sections={sections} form={form} />
        </>
      );
    case "about":
      return <AboutTheme sections={sections} />;
    case "company":
      return <CompanyTheme sections={sections} form={form} />;
    case "listing":
      return <SitePages sections={sections} form={form} />;
    case "portfolio":
      return (
        <>
          {sections.map((section, index) => {
            if (section.type === "portfolio_archive") return <PortfolioArchive key={index} props={section.props} />;
            if (section.type === "blog_cards") return <Blog key={index} props={section.props} />;
            return null;
          })}
        </>
      );
    case "single":
      return (
        <>
          {sections.map((section, index) => {
            if (section.type === "theme_html")
              return (
                <ThemeHtml
                  key={index}
                  html={section.props.html}
                  styles={section.props.styles}
                  pageSlug={page.slug}
                  recaptchaSiteKey={form.recaptchaSiteKey}
                />
              );
            if (section.type === "portfolio_detail") return <PortfolioDetail key={index} detail={section.props} />;
            if (section.type === "author_profile") return <AuthorProfile key={index} props={section.props} />;
            if (section.type === "portfolio_cards") return <Portfolio key={index} props={section.props} />;
            if (section.type === "blog_cards") return <Blog key={index} props={section.props} />;
            return null;
          })}
        </>
      );
    default:
      if (sections.some((section) => section.type === "theme_html")) {
        return (
          <>
            <FaqJsonLd sections={sections} />
            {sections.map((section, index) =>
              section.type === "theme_html" ? (
                <ThemeHtml
                  key={index}
                  html={section.props.html}
                  styles={section.props.styles}
                  wrapper={section.props.wrapper}
                  pageSlug={page.slug}
                  recaptchaSiteKey={form.recaptchaSiteKey}
                />
              ) : null,
            )}
          </>
        );
      }
      return <MenuTheme sections={sections} form={form} />;
  }
}
