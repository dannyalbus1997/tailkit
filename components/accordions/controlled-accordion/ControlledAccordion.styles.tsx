import { cn } from "@utils";
import type { AccordionVariantClasses } from "../Accordion.data";

interface ControlledAccordionStyleArgs {
  accordionVariantStyles?: AccordionVariantClasses;
  summaryRootStyles?: string;
  summaryContentStyles?: string;
  customStyles?: string;
}

export const controllerdAccordionStyles = ({
  accordionVariantStyles,
  summaryRootStyles,
  summaryContentStyles,
  customStyles,
}: ControlledAccordionStyleArgs) => ({
  root: cn(
    "rounded-card bg-transparent shadow-none",
    accordionVariantStyles?.root,
    customStyles,
  ),
  summary: cn(accordionVariantStyles?.summary, summaryRootStyles),
  content: cn(
    "flex items-center",
    accordionVariantStyles?.summaryContent,
    summaryContentStyles,
  ),
  details: cn(accordionVariantStyles?.details),
});
