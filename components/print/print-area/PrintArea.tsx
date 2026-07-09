import React, { type ElementType, type ReactNode } from "react";
import { cn } from "@utils";

interface PrintAreaProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  component?: ElementType;
  className?: string;
}

/**
 * PrintArea Component
 * Content wrapped in this component will be VISIBLE when printing
 * and will take the full width of the page.
 *
 * @example
 * <PrintArea>
 *   <h1>Invoice #123</h1>
 *   <p>This content will be printed</p>
 * </PrintArea>
 */
export const PrintArea = ({
  children,
  component: Component = "div",
  className,
  ...rest
}: PrintAreaProps) => {
  return (
    <Component
      className={cn("print-area print:block print:w-full", className)}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default PrintArea;
