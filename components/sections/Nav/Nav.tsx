"use client";

import { useState } from "react";

import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Nav.desktop.css";
import "./Nav.mobile.css";

export const Nav = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const { brand, nav } = dictionary;

  const closeMenu = (): void => {
    setIsOpen(false);
  };

  const toggleMenu = (): void => {
    setIsOpen((open) => !open);
  };

  return (
    <nav aria-label="Main">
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
          <a href={`#${SECTION_IDS.work}`} onClick={closeMenu}>
            {nav.work}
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
