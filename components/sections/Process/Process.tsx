"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Process.desktop.css";
import "./Process.mobile.css";

export const Process = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { process } = dictionary;

  return (
    <section className="proc" id={SECTION_IDS.process}>
      <div className="wrap">
        <span className="lbl">{process.label}</span>
        <h2>{process.title}</h2>
        <p className="intro">{process.intro}</p>
      </div>
      <div
        className="strip"
        tabIndex={0}
        aria-label={process.stripAria}
      >
        {process.frames.map((frame) => (
          <div className="fr" key={frame.label}>
            <MediaSlot slot={frame.mediaSlot} />
            <span>{frame.label}</span>
          </div>
        ))}
      </div>
      <p className="hint">{process.hint}</p>
    </section>
  );
};
