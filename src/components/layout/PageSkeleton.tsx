import type { CSSProperties } from "react";
import type { SkeletonKind } from "@/lib/navigation/skeleton-kind";

function Bar({ className = "rsw-skel-line", width }: { className?: string; width?: CSSProperties["width"] }) {
  return <span className={`rsw-skel ${className}`} style={width ? { width } : undefined} />;
}

function Lines({ widths }: { widths: string[] }) {
  return (
    <>
      {widths.map((width, index) => (
        <Bar key={index} width={width} />
      ))}
    </>
  );
}

/** Gray "Trusted by" band with a logo row, which follows the hero on most pages. */
function LogoBand() {
  return (
    <section className="rsw-bg-gray">
      <div className="container text-center">
        <Bar className="rsw-skel-heading mx-auto" width="32%" />
        <div className="row g-3 mt-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="col-4 col-lg-2">
              <Bar className="rsw-skel-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Service, AI, industry and company pages: text and buttons beside an image or form. */
function SplitSkeleton() {
  return (
    <>
      <section className="rsw-bg-white">
        <div className="container">
          <div className="row align-items-center row-gap-4">
            <div className="col-12 col-lg-6">
              <Bar className="rsw-skel-eyebrow" width="45%" />
              <Bar className="rsw-skel-title" width="90%" />
              <Bar className="rsw-skel-title" width="65%" />
              <div className="mt-4">
                <Lines widths={["100%", "95%", "88%", "60%"]} />
              </div>
              <div className="d-flex gap-3 mt-4">
                <Bar className="rsw-skel-pill" />
                <Bar className="rsw-skel-pill" />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <Bar className="rsw-skel-media" />
            </div>
          </div>
        </div>
      </section>
      <LogoBand />
    </>
  );
}

function BlogDetailSkeleton() {
  return (
    <>
      <section className="rsw-bg-white">
        <div className="container">
          <div className="rsw-skel-card">
            <div className="row align-items-center row-gap-4">
              <div className="col-12 col-lg-6">
                <Bar className="rsw-skel-eyebrow" width="40%" />
                <Bar className="rsw-skel-title" width="95%" />
                <Bar className="rsw-skel-title" width="85%" />
                <Bar className="rsw-skel-title" width="40%" />
                <Bar className="rsw-skel-eyebrow mt-3" width="45%" />
              </div>
              <div className="col-12 col-lg-6">
                <Bar className="rsw-skel-media" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="rsw-bg-gray">
        <div className="container">
          <div className="rsw-skel-card">
            <Bar className="rsw-skel-heading" width="30%" />
            <Lines widths={["70%", "55%"]} />
          </div>
        </div>
      </section>
    </>
  );
}

function PortfolioDetailSkeleton() {
  return (
    <section className="rsw-bg-white">
      <div className="container text-center">
        <Bar className="rsw-skel-title mx-auto" width="60%" />
        <Bar className="rsw-skel-title mx-auto" width="45%" />
        <Bar className="mx-auto mt-3 rsw-skel-line" width="40%" />
        <Bar className="rsw-skel-pill mx-auto mt-3" />
        <Bar className="rsw-skel-media rsw-skel-media-wide mt-4" />
      </div>
    </section>
  );
}

function BlogListSkeleton() {
  return (
    <section className="rsw-bg-white">
      <div className="container">
        <div className="text-center">
          <Bar className="rsw-skel-title mx-auto" width="55%" />
          <Bar className="rsw-skel-title mx-auto" width="35%" />
          <Bar className="mx-auto mt-3 rsw-skel-line" width="25%" />
        </div>
        <div className="rsw-skel-card mt-4">
          <div className="row align-items-center row-gap-4">
            <div className="col-12 col-lg-6">
              <Bar className="rsw-skel-eyebrow" width="35%" />
              <Bar className="rsw-skel-heading" width="95%" />
              <Bar className="rsw-skel-heading" width="70%" />
              <div className="mt-3">
                <Lines widths={["100%", "92%", "60%"]} />
              </div>
              <Bar className="rsw-skel-pill mt-3" />
            </div>
            <div className="col-12 col-lg-6">
              <Bar className="rsw-skel-media" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TextSkeleton() {
  return (
    <section className="rsw-bg-white">
      <div className="container">
        <Bar className="rsw-skel-title mx-auto mb-5" width="35%" />
        <div className="col-12 col-lg-10 mx-auto">
          <Lines widths={["100%", "96%", "70%"]} />
          <div className="mt-4">
            <Lines widths={["100%", "92%", "45%"]} />
          </div>
          <div className="mt-4">
            <Lines widths={["100%", "98%", "94%", "60%"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

const skeletons: Record<SkeletonKind, () => React.JSX.Element> = {
  split: SplitSkeleton,
  blogDetail: BlogDetailSkeleton,
  portfolioDetail: PortfolioDetailSkeleton,
  blogList: BlogListSkeleton,
  text: TextSkeleton,
};

/** First screen of the page being opened, shown in <main> while it loads. */
export function PageSkeleton({ kind }: { kind: SkeletonKind }) {
  const Skeleton = skeletons[kind];
  return (
    <div className="rsw-skeleton" role="status" aria-live="polite" aria-busy="true">
      <span className="visually-hidden">Loading page</span>
      <Skeleton />
    </div>
  );
}
