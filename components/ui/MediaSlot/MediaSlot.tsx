import type { ElementType, ReactNode } from "react";

import "./MediaSlot.css";

type MediaSlotProps = {
  slot: string;
  className?: string;
  as?: "figure" | "div";
  children?: ReactNode;
};

export const MediaSlot = ({
  slot,
  className = "",
  as = "figure",
  children,
}: MediaSlotProps): React.ReactElement => {
  const Tag = as as ElementType;

  return (
    <Tag className={`ph ${className}`.trim()} data-slot={slot}>
      {children}
    </Tag>
  );
};
