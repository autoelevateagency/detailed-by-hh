"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_IDS } from "@/lib/constants";

import "./Testimonials.desktop.css";
import "./Testimonials.mobile.css";

export const Testimonials = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { testimonials } = dictionary;
  const total = testimonials.items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useEffectEvent((index: number): void => {
    setActiveIndex((index + total) % total);
  });

  const goPrev = (): void => {
    goTo(activeIndex - 1);
  };

  const goNext = (): void => {
    goTo(activeIndex + 1);
  };

  useEffect(() => {
    if (isPaused || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      goTo(activeIndex + 1);
    }, 6500);

    return () => {
      window.clearInterval(timer);
    };
  }, [activeIndex, isPaused, total]);

  const active = testimonials.items[activeIndex];

  return (
    <section className="tstm" id={SECTION_IDS.testimonials}>
      <div className="wrap">
        <Reveal as="header" className="tstm-head">
          <span className="lbl">{testimonials.label}</span>
          <h2>{testimonials.title}</h2>
          <p className="tstm-intro">{testimonials.intro}</p>
        </Reveal>

        <Reveal
          className="tstm-stage"
          variant="fade"
          delay={140}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="tstm-quote-mark" aria-hidden="true">
            “
          </div>

          <div
            className="tstm-viewport"
            aria-live="polite"
            aria-atomic="true"
          >
            {testimonials.items.map((item, index) => (
              <blockquote
                key={`${item.name}-${item.service}`}
                className={`tstm-slide${index === activeIndex ? " is-active" : ""}`}
                aria-hidden={index === activeIndex ? undefined : true}
              >
                <p className="tstm-quote">{item.quote}</p>
                <footer className="tstm-meta">
                  <div>
                    <cite className="tstm-name">{item.name}</cite>
                    <span className="tstm-detail">{item.detail}</span>
                  </div>
                  <span className="tstm-service">{item.service}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="tstm-controls">
            <div className="tstm-progress" aria-hidden="true">
              <span className="tstm-progress__index">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="tstm-progress__track">
                <span
                  className="tstm-progress__fill"
                  style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                />
              </span>
              <span className="tstm-progress__total">
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="tstm-nav">
              <button
                type="button"
                className="tstm-btn"
                onClick={goPrev}
                aria-label={testimonials.prev}
              >
                ←
              </button>
              <button
                type="button"
                className="tstm-btn"
                onClick={goNext}
                aria-label={testimonials.next}
              >
                →
              </button>
            </div>
          </div>

          <div className="tstm-dots" role="tablist" aria-label={testimonials.label}>
            {testimonials.items.map((item, index) => (
              <button
                key={`dot-${item.name}`}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`${item.name}, ${index + 1} of ${total}`}
                className={`tstm-dot${index === activeIndex ? " is-active" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </Reveal>

        <p className="tstm-active-sr">
          {active.name}: {active.service}
        </p>
      </div>
    </section>
  );
};
