import type { ReactNode } from "react";

export interface ControlledAccordionsPropsI {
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
  onMouseEnter?: (id?: string) => void;
  onMouseLeave?: (id?: string | null) => void;
  expandIcon?: ReactNode;
  id?: string;
  onAccordionClick?: (args: {
    setExpanded?: (value: string) => void;
    newExpanded: boolean;
    id?: string;
  }) => void;
  expanded?: string;
  setExpanded?: (value: string) => void;
}
