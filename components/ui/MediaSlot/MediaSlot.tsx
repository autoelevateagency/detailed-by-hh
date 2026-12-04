import Image from "next/image";
import type { ElementType, ReactNode } from "react";

import "./MediaSlot.css";

type MediaSlotProps = {
  alt: string;
  src?: string;
  videoSrc?: string;
  className?: string;
  as?: "figure" | "div";
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
};

export const MediaSlot = ({
  alt,
  src,
  videoSrc,
  className = "",
  as = "figure",
  sizes = "(max-width: 640px) 100vw, 60vw",
  priority = false,
  children,
}: MediaSlotProps): React.ReactElement => {
  const Tag = as as ElementType;
  const hasMedia = Boolean(src || videoSrc);

  return (
    <Tag
      className={`ph ${hasMedia ? "ph--media" : ""} ${className}`.trim()}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
        />
      ) : null}
      {videoSrc ? (
        <video
          className="ph__video"
          src={videoSrc}
          poster={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden={src ? true : undefined}
          aria-label={src ? undefined : alt}
        />
      ) : null}
      {children}
    </Tag>
  );
};
