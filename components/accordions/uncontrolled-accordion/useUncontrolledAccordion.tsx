"use client";

import { useMemo } from "react";
import { uncontrollerdAccordionStyles } from "./UncontrolledAccordion.styles";
import { ACCORDION_VARIANTS, accordionStyles } from "../Accordion.data";
import type { UncontrolledAccordionsPropsI } from "./UncontrolledAccordion.interface";

export const useUncontrolledAccordion = (
  props: UncontrolledAccordionsPropsI,
) => {
  const {
    summaryRootStyles,
    summaryContentStyles,
    customStyles,
    variantType = ACCORDION_VARIANTS.SECONDARY,
  } = props;

  const accordionVariantStyles = accordionStyles?.[variantType];

  const uncontrolledAccordionStyle = useMemo(
    () =>
      uncontrollerdAccordionStyles({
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
    uncontrolledAccordionStyle,
  };
};
