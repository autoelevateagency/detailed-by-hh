"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./About.desktop.css";
import "./About.mobile.css";

export const About = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { about } = dictionary;

  return (
    <section className="about" id={SECTION_IDS.about}>
      <div className="wrap ab">
        <MediaSlot slot={about.mediaSlot} />
        <div>
          <span className="lbl">{about.label}</span>
          <h2>{about.title}</h2>
          <div className="pts">
            {about.points.map((point) => (
              <div key={point.title}>
                <h3 className={point.emphasis ? "ins" : undefined}>
                  {point.title}
                </h3>
                <p>{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
