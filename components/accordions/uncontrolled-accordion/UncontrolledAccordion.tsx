"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@utils";
import type { UncontrolledAccordionsPropsI } from "./UncontrolledAccordion.interface";
import { ACCORDION_VARIANTS, expandIcons } from "../Accordion.data";
import { useUncontrolledAccordion } from "./useUncontrolledAccordion";
import { CustomTypography } from "../../custom-typography";

const ITEM_VALUE = "item";

export const UncontrolledAccordion = (props: UncontrolledAccordionsPropsI) => {
  const {
    accordionSummary,
    children,
    summaryTitle,
    variantType = ACCORDION_VARIANTS.SECONDARY,
    summaryKey = summaryTitle,
    disabled,
    hasHover = false,
    onMouseEnter,
    onMouseLeave,
    expandIcon,
  } = props;

  const { uncontrolledAccordionStyle } = useUncontrolledAccordion(props);

  const mappedExpandIcon = expandIcon ?? expandIcons?.[variantType];

  return (
    <Accordion.Root
      type="single"
      collapsible
      disabled={disabled}
      className={uncontrolledAccordionStyle.root}
    >
      <Accordion.Item value={ITEM_VALUE} className="border-none">
        <Accordion.Header
          className={cn("flex", uncontrolledAccordionStyle.summary)}
        >
          <Accordion.Trigger
            className={cn(
              "group flex w-full items-center justify-between gap-2 px-3 py-2 text-left",
              uncontrolledAccordionStyle.content,
            )}
            {...(hasHover
              ? {
                  onMouseEnter: () => onMouseEnter?.(summaryKey),
                  onMouseLeave: () => onMouseLeave?.(null),
                }
              : {})}
          >
            <span className="flex items-center gap-2">
              {accordionSummary}
              {summaryTitle && (
                <CustomTypography>{summaryTitle}</CustomTypography>
              )}
            </span>
            <span className="flex shrink-0 items-center transition-transform group-data-[state=open]:rotate-180">
              {mappedExpandIcon}
            </span>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content
          className={cn(
            "overflow-hidden transition-all",
            uncontrolledAccordionStyle.details,
          )}
        >
          {children}
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default UncontrolledAccordion;
