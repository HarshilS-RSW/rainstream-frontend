"use client";

import { useState } from "react";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { RichText } from "@/components/ui/RichText";
import { htmlProps } from "@/lib/html";
import type { Cf7FormData, FormConfig, Section } from "@/types/content";

type ListingProps = Extract<Section, { type: "listing" }>["props"];

function QuoteModal({
  form,
  cf7,
  values,
  onClose,
}: {
  form: FormConfig;
  cf7?: Cf7FormData | null;
  values: Record<string, string>;
  onClose: () => void;
}) {
  return (
    <div className="modal fade show d-block" role="dialog" aria-modal="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <button type="button" className="btn-close" aria-label="Close" onClick={onClose}>
            <i className="fa-solid fa-xmark" />
          </button>
          <div className="modal-header">
            <h3 className="modal-title">Request a Quote</h3>
          </div>
          <div className="modal-body">
            <div className="apply-form">
              <QuoteForm form={form} cf7={cf7} title="" values={values} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PpcPackages({ props, form }: { props: ListingProps; form: FormConfig }) {
  const [selected, setSelected] = useState("");
  return (
    <div className="main">
      <section id="pcp-hero-section" className="rsw-bg-gray pb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-10 text-center">
              <h2 className="section-title-spacing">
                <RichText html={props.title || ""} />
              </h2>
              {props.description ? <p>{props.description}</p> : null}
            </div>
          </div>
        </div>
      </section>
      <section id="pcp-packages-section">
        <div className="container">
          <div className="row g-0 align-items-start justify-content-center">
            {props.items?.map((item) => (
              <div className={`col-sm-9 col-md-4 pcp-package-wrapper${item.platform === "featured" ? " featured" : ""}`} key={item.title}>
                <div className={`pcp-package-card${item.platform === "featured" ? " featured-card" : ""}`}>
                  <div className={`pcp-card-header${item.platform === "featured" ? " featured-header" : ""}`}>
                    <h3 className="m-0" {...htmlProps(item.title)} />
                  </div>
                  <div className="pcp-card-body">
                    <div className="pcp-price-section">
                      <div className="pcp-price-block">
                        <h3 dangerouslySetInnerHTML={{ __html: item.meta || "" }} />
                        {item.excerpt ? <h5>{item.excerpt}</h5> : null}
                      </div>
                      {item.urlText ? (
                        <button type="button" className="primary-btn" onClick={() => setSelected(item.title || "")}>
                          {item.urlText}
                        </button>
                      ) : null}
                    </div>
                    {(item.review || "").split("\n").filter(Boolean).map((feature, index) => (
                      <div className={`pcp-feature-row${index % 2 === 1 ? " alt" : ""}`} key={`${item.title}-${index}`}>
                        {feature.includes("section-header-row") ? <div dangerouslySetInnerHTML={{ __html: feature }} /> : <p>• {feature}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selected ? (
        <QuoteModal form={form} cf7={props.cf7} values={{ selected_ppc_package: selected }} onClose={() => setSelected("")} />
      ) : null}
    </div>
  );
}

function SeoPackages({ props, form }: { props: ListingProps; form: FormConfig }) {
  const plans = props.items ?? [];
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState("");
  return (
    <>
      <section className="seo-banner-header-part mt-0 rounded-0">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-12">
              <div className="header-part">
                <h1 className="main-heading">
                  <RichText html={props.title || ""} />
                </h1>
                {props.description ? <p>{props.description}</p> : null}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-spacer variant-2 seo-pricing-section">
        <div id="seo-price-table" className="innner-part">
          <div className="container">
            <div className="desktop-pricing d-none d-lg-block">
              <table className="table main-table">
                <thead>
                  <tr>
                    <th />
                    {plans.map((plan) => (
                      <th key={plan.title}>
                        <div className="table-header">
                          <h3 className="title" {...htmlProps(plan.title)} />
                          <p>
                            <strong>
                              <RichText html={plan.meta || ""} />
                            </strong>
                          </p>
                          <p>{plan.excerpt}</p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {props.groups?.flatMap((group, groupIndex) => {
                    const rows = [
                      <tr className="heading-part" key={group.title}>
                        <td colSpan={plans.length + 1} className="title">
                          {group.title}
                        </td>
                      </tr>,
                      ...(group.rows ?? []).map((row) => (
                        <tr key={`${group.title}-${row.name}`}>
                          <td>{row.name}</td>
                          {row.cells?.map((cell, index) => (
                            <td key={`${row.name}-${index}`}>
                              {cell === "yes" || cell === "no" ? <i className={`fa ${cell === "yes" ? "fa-check text-success" : "fa-times text-danger"}`} /> : cell}
                            </td>
                          ))}
                        </tr>
                      )),
                    ];
                    if (groupIndex === (props.groups?.length || 1) - 1 && props.ctaText) {
                      rows.push(
                        <tr key={`${group.title}-buy`}>
                          <td />
                          {plans.map((plan) => (
                            <td key={plan.title}>
                              <button type="button" className="seo-buy-now primary-btn w-100" onClick={() => setSelected(plan.title || "")}>
                                {props.ctaText}
                              </button>
                            </td>
                          ))}
                        </tr>,
                      );
                    }
                    return rows;
                  })}
                </tbody>
              </table>
            </div>
            <div className="seo-page-responsive-view d-lg-none">
              <div className="nav nav-tabs justify-content-center gap-2 mb-3">
                {plans.map((plan, index) => (
                  <button type="button" key={plan.title} className={`nav-link${index === active ? " active" : ""}`} onClick={() => setActive(index)}>
                    {plan.title}
                  </button>
                ))}
              </div>
              <div className="text-center mb-3">
                <h3>{plans[active]?.title}</h3>
                <p>
                  <strong>
                    <RichText html={plans[active]?.meta || ""} />
                  </strong>
                </p>
                <p>{plans[active]?.excerpt}</p>
              </div>
              {props.groups?.map((group) => (
                <div key={group.title}>
                  <h4 {...htmlProps(group.title)} />
                  {group.rows?.map((row) => (
                    <p key={row.name}>
                      {row.name}: {row.cells?.[active] === "yes" ? "Yes" : row.cells?.[active] === "no" ? "No" : row.cells?.[active]}
                    </p>
                  ))}
                </div>
              ))}
              {props.ctaText ? (
                <button type="button" className="primary-btn" onClick={() => setSelected(plans[active]?.title || "")}>
                  {props.ctaText}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {selected ? (
        <QuoteModal form={form} cf7={props.cf7} values={{ selected_seo_package: selected }} onClose={() => setSelected("")} />
      ) : null}
    </>
  );
}

export function PackagePages({ props, form }: { props: ListingProps; form: FormConfig }) {
  if (props.variant === "ppc") return <PpcPackages props={props} form={form} />;
  return <SeoPackages props={props} form={form} />;
}
