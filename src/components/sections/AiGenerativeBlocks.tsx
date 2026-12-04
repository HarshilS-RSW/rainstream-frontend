import { htmlProps } from "@/lib/html";
import type { AiBlock, Packed } from "@/components/sections/AiBlocks";
import { Btn, Pyramid, Title } from "@/components/sections/AiPrimitives";

/** Markup that only templates/template-generative-ai.php uses for layouts shared with other AI templates. */

export function GenEnterpriseGrade({ block }: { block: AiBlock }) {
  return (
    <section id="enterprise-grade-security" className="rsw-bg-gray">
      <div className="container">
        <div className="row grade-securitty-inner-card2 mx-1 row-gap-4">
          <div className="col-lg-5 col-md-12">
            <Pyramid icons={block.detail?.logos || []} rowClass="row" />
          </div>
          <div className="col-lg-7 col-md-12">
            <div>
              <div className="inner-content">
                <Title html={block.title} />
                <p>{block.description}</p>
                <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="secondary-btn rounded-pill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GenSolveEvery({ block }: { block: AiBlock }) {
  return (
    <section id="solve-evry-challanges" className="new-index-page rsw-bg-gray">
      <div className="container">
        <div className="row align-items-center row-gap-3">
          <div className="col-md-6">
            <Title html={block.title} />
            <div className="content-wrapper my-4">
              {block.items?.map((item) => (
                <div className="content-wrapper-inner" key={item.title}>
                  <div className="image-div">{item.image?.url ? <img loading="lazy" decoding="async" src={item.image.url} alt={item.image.alt || ""} /> : null}</div>
                  <div className="content-text">
                    <h4 {...htmlProps(item.title)} />
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Btn text={block.buttons?.[0]?.text} url={block.buttons?.[0]?.url} className="primary-btn" />
          </div>
          <div className="col-md-6">
            <div className="image-wrapper">{block.image?.url ? <img loading="lazy" decoding="async" src={block.image.url} alt={block.image.alt || ""} /> : null}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mobile grid under the desktop tabs; the theme CSS shows it below the tab breakpoint. */
export function GenServiceCards({ tabs }: { tabs: Packed[] }) {
  return (
    <div id="gen-ai-dev-service-section-cards-grid">
      {tabs.map((tab, index) => (
        <div id="gen-ai-dev-service-section-card" data-service-id={`service-${index}`} key={`${tab.title}-card`}>
          <div id="gen-ai-dev-service-section-card-image-container">
            {tab.image?.url ? <img loading="lazy" decoding="async" className="gen-ai-dev-service-section-image" src={tab.image.url} alt={tab.image.alt || tab.title || ""} /> : null}
          </div>
          <div id="gen-ai-dev-service-section-card-content-container">
            <h4 {...htmlProps(tab.title)} />
            <p>{tab.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
