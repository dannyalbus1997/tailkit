import type { ReactNode } from "react";

export interface UncontrolledAccordionsPropsI {
  children: ReactNode;
  accordionSummary?: ReactNode;
  summaryTitle?: string;
  variantType?: string;
  customStyles?: string;
  summaryRootStyles?: string;
  summaryContentStyles?: string;
  disableGutters?: boolean;
  summaryKey?: string;
  disabled?: boolean;
  hasHover?: boolean;
  onMouseEnter?: (key?: string) => void;
  onMouseLeave?: (key?: string | null) => void;
  expandIcon?: ReactNode;
}
