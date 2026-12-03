"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Work.desktop.css";
import "./Work.mobile.css";

export const Work = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { work } = dictionary;

  return (
    <section className="work" id={SECTION_IDS.work}>
      <div className="wrap">
        <span className="lbl">{work.label}</span>
        <h2>{work.title}</h2>
        <div className="wg">
          <figure className="w1">
            <MediaSlot as="div" slot={work.slots.featured} />
            <figcaption>{work.captions.exteriorFinish}</figcaption>
          </figure>
          <figure className="w2">
            <MediaSlot as="div" slot={work.slots.wheel} />
            <figcaption>{work.captions.wheels}</figcaption>
          </figure>
          <figure className="w3">
            <MediaSlot as="div" slot={work.slots.fullWidth} />
          </figure>
          <figure className="w4">
            <MediaSlot as="div" slot={work.slots.interior} />
            <figcaption>{work.captions.interior}</figcaption>
          </figure>
          <figure className="w5">
            <MediaSlot as="div" slot={work.slots.exterior} />
            <figcaption>{work.captions.exterior}</figcaption>
          </figure>
          <div className="ba">
            <MediaSlot as="div" slot={work.slots.before} />
            <MediaSlot as="div" slot={work.slots.after} />
            <p>{work.beforeAfterNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
