"use client";

import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS, SOCIAL_LINKS } from "@/lib/constants";

import "./Footer.desktop.css";
import "./Footer.mobile.css";

export const Footer = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { brand, footer } = dictionary;

  return (
    <footer>
      <div className="wrap">
        <Reveal className="ft" variant="fade">
          <div>
            <a href={`#${SECTION_IDS.top}`} className="logo">
              <span className="mono">{brand.short}</span>
              <span>{brand.name}</span>
            </a>
            <p>{footer.tagline}</p>
          </div>
          <ul>
            <li>
              <a href={`#${SECTION_IDS.services}`}>{footer.links.exterior}</a>
            </li>
            <li>
              <a href={`#${SECTION_IDS.services}`}>{footer.links.wheels}</a>
            </li>
            <li>
              <a href={`#${SECTION_IDS.services}`}>{footer.links.interior}</a>
            </li>
            <li>
              <a href={`#${SECTION_IDS.process}`}>{footer.links.process}</a>
            </li>
          </ul>
          <ul>
            <li>
              <a
                href={SOCIAL_LINKS.brandInstagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.social.brandHandle}
              </a>
            </li>
            <li>
              <a
                href={SOCIAL_LINKS.founderInstagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.social.founder}
              </a>
            </li>
            <li>
              <a href={`#${SECTION_IDS.contact}`}>{footer.links.enquire}</a>
            </li>
          </ul>
        </Reveal>
        <Reveal as="p" className="copy" delay={120}>
          {footer.copy}
        </Reveal>
      </div>
    </footer>
  );
};
