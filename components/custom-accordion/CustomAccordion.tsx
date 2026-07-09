"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";
import { Button } from "../buttons";
import MinusIcon from "../icons/MinusIcon";
import PlusIcon from "../icons/PlusIcon";
import type { CustomAccordionPropsI } from "./CustomAccordion.interface";
import { useCustomAccordion } from "./useCustomAccordion";

const ITEM_VALUE = "item";

const CustomAccordion: React.FC<CustomAccordionPropsI> = (
  props: CustomAccordionPropsI,
) => {
  const {
    inlineHeaderRequired,
    submitButtonProps,
    accordionIcon,
    handleSubmit,
    titleVariant,
    buttonTitle,
    extraIcon,
    subTitle,
    children,
    disabled,
    showBtn,
    title,
    className,
  } = props;

  const { currentExpanded, setIsHovered, handleChange } =
    useCustomAccordion(props);

  return (
    <Accordion.Root
      type="single"
      collapsible
      disabled={disabled}
      value={currentExpanded ? ITEM_VALUE : ""}
      onValueChange={(value) => handleChange(null, value === ITEM_VALUE)}
      className={cn(
        "rounded-[25px] bg-transparent shadow-none",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <Accordion.Item value={ITEM_VALUE} className="border-none">
        <Accordion.Header
          className="flex flex-col"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={cn(
              "flex items-center justify-between gap-2",
              inlineHeaderRequired && "flex-row",
            )}
          >
            <Accordion.Trigger className="group mt-[3px] flex flex-1 items-center justify-between gap-2 py-2 text-left">
              <span className="flex w-full items-center justify-between">
                <CustomTypography variant={titleVariant || "textMd"}>
                  {title}
                </CustomTypography>
                {extraIcon && (
                  <span className="flex items-center">{extraIcon}</span>
                )}
              </span>
              <span className="flex h-[2.5rem] w-[2.5rem] shrink-0 items-center justify-center text-neutral-500">
                {accordionIcon ?? (
                  <>
                    <MinusIcon className="hidden h-[2.5rem] w-[2.5rem] group-data-[state=open]:block" />
                    <PlusIcon className="h-[2.5rem] w-[2.5rem] group-data-[state=open]:hidden" />
                  </>
                )}
              </span>
            </Accordion.Trigger>

            {showBtn && (
              <Button onClick={handleSubmit} {...submitButtonProps}>
                {buttonTitle}
              </Button>
            )}
          </div>
          {subTitle}
        </Accordion.Header>

        <Accordion.Content className="overflow-hidden transition-all data-[state=closed]:animate-none">
          <div className="pt-2">{children}</div>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default CustomAccordion;
