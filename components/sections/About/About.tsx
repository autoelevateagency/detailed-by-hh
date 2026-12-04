"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { SITE_MEDIA } from "@/data/media";
import { SECTION_IDS } from "@/lib/constants";

import "./About.desktop.css";
import "./About.mobile.css";

export const About = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { about } = dictionary;

  return (
    <section className="about" id={SECTION_IDS.about}>
      <div className="wrap ab">
        <Reveal variant="left">
          <MediaSlot
            src={SITE_MEDIA.aboutPortrait}
            alt={about.mediaAlt}
            sizes="(max-width: 640px) 100vw, 40vw"
          />
        </Reveal>
        <Reveal variant="right" delay={120}>
          <span className="lbl">{about.label}</span>
          <h2>{about.title}</h2>
          <div className="pts">
            {about.points.map((point, index) => (
              <Reveal
                key={point.title}
                as="div"
                delay={180 + index * 90}
              >
                <h3 className={point.emphasis ? "ins" : undefined}>
                  {point.title}
                </h3>
                <p>{point.body}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
