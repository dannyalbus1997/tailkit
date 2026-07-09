import ChevronDownIcon from "../icons/ChevronDownIcon";

export const ACCORDION_VARIANTS = {
  INHERIT: "inherit",
  SECONDARY: "secondary",
  TERTIARY: "tertiary",
  CARD: "card",
} as const;

export type AccordionVariant =
  (typeof ACCORDION_VARIANTS)[keyof typeof ACCORDION_VARIANTS];

export const expandIcons: Record<string, React.ReactNode> = {
  [ACCORDION_VARIANTS.INHERIT]: <ChevronDownIcon />,
  [ACCORDION_VARIANTS.SECONDARY]: <ChevronDownIcon />,
  [ACCORDION_VARIANTS.TERTIARY]: <ChevronDownIcon />,
  [ACCORDION_VARIANTS.CARD]: <ChevronDownIcon />,
};

export interface AccordionVariantClasses {
  root?: string;
  summary?: string;
  summaryContent?: string;
  details?: string;
}

/** Tailwind port of the per-variant `sx` styling used by the MUI accordions. */
export const accordionStyles: Record<string, AccordionVariantClasses> = {
  [ACCORDION_VARIANTS.SECONDARY]: {
    root: "mt-1",
    summary: "bg-primary-light rounded-card",
    details: "bg-surface h-full",
  },
  [ACCORDION_VARIANTS.INHERIT]: {
    summary: "bg-inherit text-inherit",
  },
  [ACCORDION_VARIANTS.TERTIARY]: {
    root: "mb-2",
    summary:
      "bg-surface text-muted rounded-card border-l-4 border-primary flex-row-reverse h-[55px]",
    summaryContent: "ml-1 border-l-4 border-primary",
    details: "bg-surface shadow-card p-2 my-1 rounded-card pl-6",
  },
  [ACCORDION_VARIANTS.CARD]: {
    root: "mt-3 rounded-[8px] shadow-card",
  },
};
