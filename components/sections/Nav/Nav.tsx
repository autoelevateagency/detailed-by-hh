"use client";

import { useEffect, useRef, useState } from "react";

import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Nav.desktop.css";
import "./Nav.mobile.css";

const DESKTOP_MQ = "(min-width: 821px)";
const TOP_SHOW_OFFSET = 24;
const DIRECTION_DELTA = 6;

export const Nav = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { brand, nav } = dictionary;

  const closeMenu = (): void => {
    setIsOpen(false);
  };

  const toggleMenu = (): void => {
    setIsOpen((open) => !open);
  };

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MQ);
    const onChange = (): void => {
      if (media.matches) {
        setIsOpen(false);
      }
    };

    onChange();
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = (): void => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsSolid(currentY > TOP_SHOW_OFFSET);

      if (currentY <= TOP_SHOW_OFFSET) {
        setIsHidden(false);
      } else if (Math.abs(delta) >= DIRECTION_DELTA) {
        setIsHidden(delta > 0);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setIsHidden(false);
    }
  }, [isOpen]);

  const navClassName = [
    isSolid && !isOpen ? "nav-solid" : "",
    isOpen ? "nav-open" : "",
    isHidden && !isOpen ? "nav-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav aria-label="Main" className={navClassName || undefined}>
      <a
        href={`#${SECTION_IDS.top}`}
        className="logo"
        aria-label={brand.homeAria}
        onClick={closeMenu}
      >
        <span className="mono">{brand.short}</span>
        <span>{brand.name}</span>
      </a>
      <button
        type="button"
        className="menu"
        aria-expanded={isOpen}
        aria-controls="links"
        onClick={toggleMenu}
      >
        {isOpen ? nav.close : nav.menu}
      </button>
      <ul id="links" className={isOpen ? "open" : undefined}>
        <li>
          <a href={`#${SECTION_IDS.top}`} onClick={closeMenu}>
            {nav.home}
          </a>
        </li>
        <li>
          <a href={`#${SECTION_IDS.services}`} onClick={closeMenu}>
            {nav.services}
          </a>
        </li>
        <li>
          <a href={`#${SECTION_IDS.process}`} onClick={closeMenu}>
            {nav.process}
          </a>
        </li>
        <li>
          <a href={`#${SECTION_IDS.testimonials}`} onClick={closeMenu}>
            {nav.testimonials}
          </a>
        </li>
        <li>
          <a href={`#${SECTION_IDS.about}`} onClick={closeMenu}>
            {nav.about}
          </a>
        </li>
        <li>
          <a href={`#${SECTION_IDS.contact}`} onClick={closeMenu}>
            {nav.contact}
          </a>
        </li>
      </ul>
      <a href={`#${SECTION_IDS.contact}`} className="btn line nav-cta">
        {nav.enquire}
      </a>
    </nav>
  );
};
