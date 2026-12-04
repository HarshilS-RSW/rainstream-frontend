import Link from "@/components/ui/NavLink";
import { BlogListing } from "@/components/sections/BlogListing";
import { PackagePages } from "@/components/sections/PackagePages";
import { siteHref } from "@/lib/site";
import { htmlProps } from "@/lib/html";
import type { FormConfig, Section } from "@/types/content";

function LegalPage({ title, html }: { title: string; html: string }) {
  return (
    <>
      <section id="portfolio-details" className="policy-page">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="banner-content rmv-banner-space">
                <div className="banner-text">
                  <h1 className="main-quote">
                    <div className="banner-link-text">
                      <span>{title}</span>
                    </div>
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="policy-content-section">
        <div className="container">
          <div className="row my-3">
            <div className="col-md-12">
              <div className="blog-details-content-part" dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SitemapPage({ title, groups }: { title: string; groups?: Extract<Section, { type: "listing" }>["props"]["groups"] }) {
  return (
    <>
      <section className="sitemap-banner-header-part mt-0 rounded-0">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-10 text-center">
              <div className="header-part">
                <h1 className="main-heading" {...htmlProps(title)} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="sitemap-link-section">
        <div className="container">
          {groups?.map((group) => (
            <div className="row mb-4 site-map-section-cards" key={group.title}>
              <div className="col-md-12">
                <h2 className="links-heading">{group.title}</h2>
              </div>
              <div className="col-md-12 listed-links-part">
                <div className="row">
                  {group.rows?.map((row) =>
                    row.pages?.length ? (
                      <div className="col-xxl-3 col-lg-4 col-sm-6 mb-4" key={row.title}>
                        <h3 className="heading-part">{row.title}</h3>
                        <ul className="common-list-content-part">
                          {row.pages.map((page) => (
                            <li key={page.url}>
                              <a href={siteHref(page.url)}>{page.title}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="col-xxl-3 col-lg-4 col-sm-6 mb-2" key={row.url || row.title}>
                        <ul className="common-list-content-part">
                          <li>
                            <a href={siteHref(row.url)}>{row.title}</a>
                          </li>
                        </ul>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ThankYouPage({ description, email, socials }: { description: string; email?: string; socials?: Array<{ icon?: string; url?: string }> }) {
  return (
    <section className="thank-you-page not-found">
      <div className="page-content">
        <div className="container error_page">
          <div className="row">
            <div className="col-lg-12">
              <h3>Thank You for Contacting Us!</h3>
              <p>{description}</p>
              <p>In the meantime, feel free to reach out to us through the following contact methods:</p>
            </div>
          </div>
        </div>
        <div className="col-lg-12 mb-5 mb-lg-0 text-center">
          <div className="contact-request-part thank-you-contact">
            <div className="row">
              <div className="col-lg-2" />
              <div className="col-lg-4">
                <div className="phone-number-part para-content">
                  <span>Give us a Call</span>
                  <p>
                    <i className="fa-solid fa-phone" />
                    Sales: <a href="tel:+917984561299">+91 79845 61299</a>
                  </p>
                  <p>
                    <i className="fa-solid fa-phone" />
                    HR: <a href="tel:+919512566601">+91 95125 66601</a>
                  </p>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="email-part para-content">
                  <span>Sales & Marketing</span>
                  {email ? (
                    <p>
                      <i className="fa-solid fa-envelope" />
                      <a href={`mailto:${email}`}>{email}</a>
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="col-lg-2" />
              <div className="col-lg-2" />
              <div className="col-lg-8">
                <div className="social-media-part">
                  <span className="para-content">Social</span>
                  <ul>
                    {socials?.map((social) => (
                      <li key={social.url}>
                        <a href={social.url || "#"} target="_blank" rel="noreferrer" aria-label="Social link">
                          <i className={social.icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-2" />
            </div>
          </div>
          <div className="container error_page">
            <div className="mt-4">
              <Link href="/" className="tran3s p_color_bg">
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SitePages({ sections, form }: { sections: Section[]; form: FormConfig }) {
  return (
    <>
      {sections.map((section, index) => {
        if (section.type !== "listing") return null;
        const props = section.props;
        if (props.variant === "blog") return <BlogListing key={index} props={props} />;
        if (props.variant === "ppc" || props.variant === "seo") return <PackagePages key={index} props={props} form={form} />;
        if (props.variant === "legal") return <LegalPage key={index} title={props.title || ""} html={props.html || ""} />;
        if (props.variant === "sitemap") return <SitemapPage key={index} title={props.title || ""} groups={props.groups} />;
        if (props.variant === "thank_you") return <ThankYouPage key={index} description={props.description || ""} email={props.email} socials={props.socials} />;
        return null;
      })}
    </>
  );
}
