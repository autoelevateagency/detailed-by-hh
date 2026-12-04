"use client";

import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS, SOCIAL_LINKS } from "@/lib/constants";

import "./Enquiry.desktop.css";
import "./Enquiry.mobile.css";

export const Enquiry = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { enquiry } = dictionary;

  return (
    <section className="enq" id={SECTION_IDS.contact}>
      <div className="wrap">
        <Reveal>
          <h2>{enquiry.title}</h2>
          <p>{enquiry.body}</p>
        </Reveal>
        <Reveal className="ctas" delay={140}>
          <a
            className="btn fill"
            href={SOCIAL_LINKS.brandInstagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            {enquiry.ctaPrimary}
          </a>
          <a
            className="btn line"
            href={SOCIAL_LINKS.brandInstagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            {enquiry.ctaSecondary}
          </a>
        </Reveal>
      </div>
    </section>
  );
};
