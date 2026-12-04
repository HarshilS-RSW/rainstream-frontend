import { AuthorPosts } from "@/components/sections/AuthorPosts";
import type { Section } from "@/types/content";

type Props = Extract<Section, { type: "author_profile" }>["props"];

const LINKEDIN_PATH =
  "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z";

/** The theme's author.php: profile header, expertise and bio sidebar, and the author's articles. */
export function AuthorProfile({ props }: { props: Props }) {
  return (
    <>
      <section id="related-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="profile-container">
                <div className="profile-image">
                  {/* eslint-disable-next-line @next/next/no-img-element -- avatars may come from Gravatar, outside the image optimizer's hosts */}
                  <img fetchPriority="high" src={props.avatar} alt={props.name} />
                </div>
                <div className="profile-box">
                  <div className="profile-content">
                    <h1 className="profile-name">{props.name}</h1>
                  </div>
                  <div className="profile-title-links">
                    {props.designation ? <h4 className="primary-text">{props.designation}</h4> : null}
                    {props.linkedin ? (
                      <div className="social-links">
                        <a href={props.linkedin} className="social-link linkedin" target="_blank" rel="noopener" aria-label={`${props.name} on LinkedIn`}>
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d={LINKEDIN_PATH} />
                          </svg>
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="new-blog-list-section" className="blog-author">
        <div className="container">
          <div className="row">
            <div className="col-sm-11 col-md-10 col-lg-12 mx-auto">
              <div className="content-wrapper">
                <div className="sidebar-outer">
                  <aside className="sidebar">
                    <h3 className="section-title fw-bold primary-text">Expertise</h3>
                    <div className="sidebar-content">
                      <div className="categories-widget">
                        <div className="category-tags">
                          {props.expertise.map((item) => (
                            <p key={item} className="primary-btn category-tag active">
                              {item}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                    <h3 className="cta-title col-md-9 section-title fw-bold primary-text">About Me</h3>
                    <p style={{ whiteSpace: "pre-line" }}>{props.bio || "No bio available."}</p>
                  </aside>
                </div>
                <AuthorPosts name={props.name} url={props.url} perPage={props.perPage} items={props.items} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
