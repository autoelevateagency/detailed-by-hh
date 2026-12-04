"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { PROCESS_MEDIA } from "@/data/media";
import { SECTION_IDS } from "@/lib/constants";

import "./Process.desktop.css";
import "./Process.mobile.css";

export const Process = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { process } = dictionary;

  return (
    <section className="proc" id={SECTION_IDS.process}>
      <div className="wrap">
        <Reveal>
          <span className="lbl">{process.label}</span>
          <h2>{process.title}</h2>
          <p className="intro">{process.intro}</p>
        </Reveal>
      </div>
      <div
        className="strip"
        tabIndex={0}
        aria-label={process.stripAria}
      >
        {process.frames.map((frame, index) => (
          <Reveal
            key={frame.label}
            className="fr"
            variant="scale"
            delay={index * 70}
            threshold={0.12}
            rootMargin="0px 0px -4% 0px"
          >
            <MediaSlot
              src={PROCESS_MEDIA[index]}
              alt={frame.mediaAlt}
              sizes="(max-width: 640px) 70vw, 34vw"
            />
            <span>{frame.label}</span>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="hint" delay={160}>
        {process.hint}
      </Reveal>
    </section>
  );
};
