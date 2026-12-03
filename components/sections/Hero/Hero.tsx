"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Hero.desktop.css";
import "./Hero.mobile.css";

export const Hero = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  return (
    <header className="hero" id={SECTION_IDS.top}>
      <MediaSlot slot={hero.mediaSlot} />
      <div className="hero-in wrap">
        <h1>
          <span>
            <i>{hero.line1}</i>
          </span>
          <span>
            <i>{hero.line2}</i>
          </span>
          <span>
            <i>{hero.line3}</i>
          </span>
        </h1>
        <p>{hero.body}</p>
        <div className="ctas">
          <a className="btn fill" href={`#${SECTION_IDS.contact}`}>
            {hero.ctaPrimary}
          </a>
          <a className="btn line" href={`#${SECTION_IDS.work}`}>
            {hero.ctaSecondary}
          </a>
        </div>
      </div>
    </header>
  );
};
