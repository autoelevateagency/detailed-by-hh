"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Services.desktop.css";
import "./Services.mobile.css";

const SERVICE_CLASS = ["s1", "s2", "s3", "s4"] as const;

export const Services = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { services } = dictionary;

  return (
    <section className="svc" id={SECTION_IDS.services}>
      <div className="wrap">
        <span className="lbl">{services.label}</span>
        <h2>{services.title}</h2>
        <div className="sg">
          {services.items.map((item, index) => (
            <article key={item.title} className={SERVICE_CLASS[index]}>
              <MediaSlot slot={item.mediaSlot} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
