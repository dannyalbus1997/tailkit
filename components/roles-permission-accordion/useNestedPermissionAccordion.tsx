"use client";

import { useState, useMemo, useCallback } from "react";
import type { NestedAccordionProps } from "./RolesPermissionAccordion.interface";

export const useNestedPermissionAccordion = (props: NestedAccordionProps) => {
  const {
    permissionItem,
    parentValues,
    parentFlattenPermissions,
    values: controlledValues,
    expanded: controlledExpanded,
    setExpanded: setControlledExpanded,
    onChange,
  } = props;

  const values = controlledValues ?? parentValues;

  const hasChildren =
    !!permissionItem.children && permissionItem.children.length > 0;
  const directValue = values[permissionItem.value] === true;

  // Calculate checkbox state for this item
  const { isChecked, someChildrenChecked } = useMemo(() => {
    let checked = directValue;
    let someChecked = false;

    if (hasChildren) {
      const allChildValues = parentFlattenPermissions(permissionItem.children!);
      const checkedChildrenCount = allChildValues.filter(
        (val) => values[val] === true,
      ).length;
      const totalChildren = allChildValues.length;

      if (directValue) {
        checked = true;
        someChecked = false;
      } else if (checkedChildrenCount === totalChildren && totalChildren > 0) {
        checked = true;
        someChecked = false;
      } else if (checkedChildrenCount > 0) {
        checked = false;
        someChecked = true;
      } else {
        checked = false;
        someChecked = false;
      }
    }

    return { isChecked: checked, someChildrenChecked: someChecked };
  }, [
    hasChildren,
    directValue,
    permissionItem,
    parentFlattenPermissions,
    values,
  ]);

  // Expansion state management
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isControlled = setControlledExpanded !== undefined;
  const currentExpanded = isControlled
    ? (controlledExpanded ?? false)
    : internalExpanded;

  const handleChange = useCallback(
    (
      event: React.SyntheticEvent<Element, Event> | null,
      expanded: boolean,
    ) => {
      if (isControlled && setControlledExpanded) {
        setControlledExpanded(expanded);
      } else {
        setInternalExpanded(expanded);
      }
      onChange?.(event, expanded);
    },
    [isControlled, setControlledExpanded, onChange],
  );

  const [isHovered, setIsHovered] = useState(false);

  return {
    values,
    hasChildren,
    isChecked,
    someChildrenChecked,
    currentExpanded,
    isHovered,
    setIsHovered,
    handleChange,
  };
};
