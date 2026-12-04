"use client";

import { MediaSlot } from "@/components/ui/MediaSlot/MediaSlot";
import { useLocale } from "@/context/LocaleContext";
import { SITE_MEDIA } from "@/data/media";
import { SECTION_IDS } from "@/lib/constants";

import "./Hero.desktop.css";
import "./Hero.mobile.css";

export const Hero = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  return (
    <header className="hero" id={SECTION_IDS.top}>
      <MediaSlot
        className="hero-media"
        src={SITE_MEDIA.hero}
        videoSrc={SITE_MEDIA.heroVideo}
        alt={hero.mediaAlt}
        sizes="100vw"
        priority
      />
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />

      <div className="hero-in wrap">
        <div className="hero-copy">
          <p className="hero-brand">{hero.brand}</p>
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
          <p className="hero-body">{hero.body}</p>
          <div className="ctas hero-ctas">
            <a className="btn fill" href={`#${SECTION_IDS.contact}`}>
              {hero.ctaPrimary}
            </a>
            <a className="hero-link" href={`#${SECTION_IDS.testimonials}`}>
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href={`#${SECTION_IDS.services}`}>
        <span>{hero.scroll}</span>
        <span className="hero-scroll__line" aria-hidden="true" />
      </a>
    </header>
  );
};
