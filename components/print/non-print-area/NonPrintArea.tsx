import React, { type ElementType, type ReactNode } from "react";
import { cn } from "@utils";

interface NonPrintAreaProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  component?: ElementType;
  className?: string;
}

/**
 * NonPrintArea Component
 * Content wrapped in this component will be HIDDEN when printing.
 * Use this for headers, sidebars, navigation, buttons etc.
 *
 * @example
 * <NonPrintArea>
 *   <Header />
 *   <Sidebar />
 *   <button>Print</button>
 * </NonPrintArea>
 */
export const NonPrintArea = ({
  children,
  component: Component = "div",
  className,
  ...rest
}: NonPrintAreaProps) => {
  return (
    <Component
      className={cn("non-print-area print:hidden", className)}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default NonPrintArea;
