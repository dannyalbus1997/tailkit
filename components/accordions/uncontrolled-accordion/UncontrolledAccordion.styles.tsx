import { cn } from "@utils";
import type { AccordionVariantClasses } from "../Accordion.data";

interface UncontrolledAccordionStyleArgs {
  accordionVariantStyles?: AccordionVariantClasses;
  summaryRootStyles?: string;
  summaryContentStyles?: string;
  customStyles?: string;
}

export const uncontrollerdAccordionStyles = ({
  accordionVariantStyles,
  summaryRootStyles,
  summaryContentStyles,
  customStyles,
}: UncontrolledAccordionStyleArgs) => ({
  root: cn(
    "rounded-card bg-transparent",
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
