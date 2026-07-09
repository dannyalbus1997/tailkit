"use client";

import { useState } from "react";
import type { CustomAccordionPropsI } from "./CustomAccordion.interface";

export const useCustomAccordion = (props: CustomAccordionPropsI) => {
  const {
    expanded: controlledExpanded = false,
    setExpanded: setControlledExpanded,
    onChange,
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const [internalExpanded, setInternalExpanded] = useState(controlledExpanded);

  // Determine whether to use internal state or controlled state
  const isControlled = setControlledExpanded !== undefined;
  const currentExpanded = isControlled ? controlledExpanded : internalExpanded;

  const handleChange = (
    event: React.SyntheticEvent<Element, Event> | null,
    expanded: boolean,
  ) => {
    if (isControlled) {
      setControlledExpanded?.(expanded);
    } else {
      setInternalExpanded(expanded);
    }
    onChange?.(event, expanded);
  };

  return {
    currentExpanded,
    isControlled,
    setInternalExpanded,
    setIsHovered,
    isHovered,
    handleChange,
  };
};
