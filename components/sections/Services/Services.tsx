"use client";

import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Services.desktop.css";
import "./Services.mobile.css";

export const Services = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { services } = dictionary;

  return (
    <section className="svc" id={SECTION_IDS.services}>
      <div className="wrap">
        <Reveal as="header" className="svc-head">
          <span className="lbl">{services.label}</span>
          <h2>{services.title}</h2>
          <p className="svc-intro">{services.intro}</p>
        </Reveal>

        <ul className="svc-list">
          {services.items.map((item, index) => (
            <Reveal
              key={item.index}
              as="li"
              className={`svc-item${item.featured ? " svc-item--featured" : ""}`}
              delay={index * 90}
            >
              <div className="svc-item__meta">
                <span className="svc-item__index">{item.index}</span>
                {item.badge ? (
                  <span className="svc-item__badge">{item.badge}</span>
                ) : null}
              </div>

              <div className="svc-item__main">
                <div className="svc-item__copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <ul className="svc-item__features">
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="svc-item__price">
                  <span className="svc-item__from">{services.fromLabel}</span>
                  <strong>{item.price}</strong>
                  <a
                    className="btn line svc-item__cta"
                    href={`#${SECTION_IDS.contact}`}
                  >
                    {services.cta}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal as="p" className="svc-note" delay={120}>
          {services.note}
        </Reveal>
      </div>
    </section>
  );
};
