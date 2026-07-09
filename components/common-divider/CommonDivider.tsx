import React from "react";
import { cn } from "@utils";

export interface CommonDividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
  children?: React.ReactNode;
}

const CommonDivider = ({
  orientation = "horizontal",
  className,
  children,
}: CommonDividerProps) => {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("mx-2 self-stretch border-l border-divider", className)}
      />
    );
  }

  // Horizontal — optionally with centered text content.
  if (children) {
    return (
      <div
        role="separator"
        className={cn("flex items-center gap-3 text-muted", className)}
      >
        <span className="h-px flex-1 bg-divider" />
        <span className="text-[1.4rem]">{children}</span>
        <span className="h-px flex-1 bg-divider" />
      </div>
    );
  }

  return <hr role="separator" className={cn("border-t border-divider", className)} />;
};

export default CommonDivider;
