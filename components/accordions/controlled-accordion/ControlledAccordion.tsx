"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@utils";
import type { ControlledAccordionsPropsI } from "./ControlledAccordion.interface";
import { ACCORDION_VARIANTS, expandIcons } from "../Accordion.data";
import { useControlledAccordion } from "./useControlledAccordion";
import { CustomTypography } from "../../custom-typography";

export const ControlledAccordion = (props: ControlledAccordionsPropsI) => {
  const {
    accordionSummary,
    children,
    summaryTitle,
    variantType = ACCORDION_VARIANTS.SECONDARY,
    disabled,
    hasHover = false,
    onMouseEnter,
    onMouseLeave,
    expandIcon,
    id = "",
    expanded,
  } = props;

  const { handleValueChange, controllerdAccordionStyle } =
    useControlledAccordion(props);

  const mappedExpandIcon = expandIcon ?? expandIcons?.[variantType];

  return (
    <Accordion.Root
      type="single"
      collapsible
      disabled={disabled}
      value={expanded ?? ""}
      onValueChange={handleValueChange}
      className={controllerdAccordionStyle.root}
    >
      <Accordion.Item value={id} className="border-none">
        <Accordion.Header className={cn("flex", controllerdAccordionStyle.summary)}>
          <Accordion.Trigger
            className={cn(
              "group flex w-full items-center justify-between gap-2 px-3 py-2 text-left",
              controllerdAccordionStyle.content,
            )}
            {...(hasHover
              ? {
                  onMouseEnter: () => onMouseEnter?.(id),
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
            controllerdAccordionStyle.details,
          )}
        >
          {children}
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default ControlledAccordion;
