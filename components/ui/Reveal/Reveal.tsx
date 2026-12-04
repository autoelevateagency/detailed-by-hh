"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children" | "style">;

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: "",
  fade: "reveal--fade",
  left: "reveal--left",
  right: "reveal--right",
  scale: "reveal--scale",
};

export const Reveal = ({
  children,
  as: Tag = "div",
  className = "",
  variant = "up",
  delay = 0,
  threshold = 0.18,
  rootMargin = "0px 0px -8% 0px",
  once = true,
  ...rest
}: RevealProps): React.ReactElement => {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(node);
          }
          return;
        }

        if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [once, rootMargin, threshold]);

  const classes = [
    "reveal",
    VARIANT_CLASS[variant],
    isVisible ? "is-visible" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const style = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <Tag ref={ref} className={classes} style={style} {...rest}>
      {children}
    </Tag>
  );
};
