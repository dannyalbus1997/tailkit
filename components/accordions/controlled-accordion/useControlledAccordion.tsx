"use client";

import { useMemo } from "react";
import { controllerdAccordionStyles } from "./ControlledAccordion.styles";
import type { ControlledAccordionsPropsI } from "./ControlledAccordion.interface";
import { ACCORDION_VARIANTS, accordionStyles } from "../Accordion.data";

export const useControlledAccordion = (props: ControlledAccordionsPropsI) => {
  const {
    setExpanded,
    onAccordionClick,
    summaryRootStyles,
    summaryContentStyles,
    customStyles,
    id,
    variantType = ACCORDION_VARIANTS.SECONDARY,
  } = props;

  const accordionVariantStyles = accordionStyles?.[variantType];

  const handleValueChange = (value: string) => {
    const newExpanded = value === id;
    if (onAccordionClick) {
      onAccordionClick({ setExpanded, newExpanded, id });
      return;
    }
    setExpanded?.(newExpanded ? (id ?? "") : "");
  };

  const controllerdAccordionStyle = useMemo(
    () =>
      controllerdAccordionStyles({
        accordionVariantStyles,
        summaryRootStyles,
        summaryContentStyles,
        customStyles,
      }),
    [
      accordionVariantStyles,
      summaryRootStyles,
      summaryContentStyles,
      customStyles,
    ],
  );

  return {
    setExpanded,
    handleValueChange,
    controllerdAccordionStyle,
  };
};
