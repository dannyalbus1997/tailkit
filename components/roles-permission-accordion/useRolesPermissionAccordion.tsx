"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import type {
  RolesPermissionAccordionPropsI,
  PermissionItem,
} from "./RolesPermissionAccordion.interface";

export const useRolesPermissionAccordion = (
  props: RolesPermissionAccordionPropsI,
) => {
  const {
    expanded: controlledExpanded = false,
    setExpanded: setControlledExpanded,
    permissions,
    values: controlledValues,
    onValuesChange,
    maxDepth = 5,
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const [internalExpanded, setInternalExpanded] = useState(controlledExpanded);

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
    props.onChange?.(event, expanded);
  };

  // Flatten all permission values recursively
  const flattenPermissions = useCallback(
    (items: PermissionItem[], depth = 0): string[] => {
      if (depth > maxDepth) return [];
      const result: string[] = [];
      items.forEach((item) => {
        result.push(item.value);
        if (item.children && item.children.length > 0) {
          result.push(...flattenPermissions(item.children, depth + 1));
        }
      });
      return result;
    },
    [maxDepth],
  );

  const allPermissionValues = useMemo(
    () => flattenPermissions(permissions),
    [permissions, flattenPermissions],
  );

  const [internalValues, setInternalValues] = useState<Record<string, boolean>>(
    () => {
      if (controlledValues) return controlledValues;
      return allPermissionValues.reduce(
        (acc, value) => {
          acc[value] = false;
          return acc;
        },
        {} as Record<string, boolean>,
      );
    },
  );

  useEffect(() => {
    if (controlledValues !== undefined) {
      setInternalValues(controlledValues);
    }
  }, [controlledValues]);

  const values = controlledValues ?? internalValues;

  const allChecked = useMemo(() => {
    if (allPermissionValues.length === 0) return false;
    return allPermissionValues.every((value) => values[value] === true);
  }, [allPermissionValues, values]);

  const someChecked = useMemo(() => {
    const checkedCount = allPermissionValues.filter(
      (value) => values[value] === true,
    ).length;
    return checkedCount > 0 && checkedCount < allPermissionValues.length;
  }, [allPermissionValues, values]);

  const updateChildren = useCallback(
    (
      item: PermissionItem,
      checked: boolean,
      newValues: Record<string, boolean>,
      depth = 0,
    ) => {
      if (depth > maxDepth) return;
      newValues[item.value] = checked;
      if (item.children && item.children.length > 0) {
        item.children.forEach((child) => {
          updateChildren(child, checked, newValues, depth + 1);
        });
      }
    },
    [maxDepth],
  );

  const updateParentAncestors = useCallback(
    (
      items: PermissionItem[],
      targetValue: string,
      newValues: Record<string, boolean>,
      depth = 0,
    ): void => {
      if (depth > maxDepth) return;

      for (const item of items) {
        if (item.children) {
          const childValues = flattenPermissions(item.children);

          if (childValues.includes(targetValue)) {
            const allChildrenChecked = childValues.every(
              (childValue) => newValues[childValue] === true,
            );
            newValues[item.value] = allChildrenChecked;
            updateParentAncestors(permissions, item.value, newValues, 0);
            return;
          }

          updateParentAncestors(
            item.children,
            targetValue,
            newValues,
            depth + 1,
          );
        }
      }
    },
    [permissions, maxDepth, flattenPermissions],
  );

  const handleCheckboxChange = useCallback(
    (value: string, checked: boolean, item?: PermissionItem) => {
      const newValues = { ...values };

      if (item) {
        updateChildren(item, checked, newValues);
        updateParentAncestors(permissions, value, newValues);
      } else {
        newValues[value] = checked;
        updateParentAncestors(permissions, value, newValues);
      }

      if (!controlledValues) {
        setInternalValues(newValues);
      }

      onValuesChange?.(newValues);
    },
    [
      values,
      controlledValues,
      permissions,
      onValuesChange,
      updateChildren,
      updateParentAncestors,
    ],
  );

  const handleHeaderCheckboxChange = useCallback(
    (checked: boolean) => {
      const newValues = allPermissionValues.reduce(
        (acc, value) => {
          acc[value] = checked;
          return acc;
        },
        {} as Record<string, boolean>,
      );

      if (!controlledValues) {
        setInternalValues(newValues);
      }

      onValuesChange?.(newValues);
    },
    [allPermissionValues, controlledValues, onValuesChange],
  );

  return {
    currentExpanded,
    isControlled,
    setInternalExpanded,
    setIsHovered,
    isHovered,
    handleChange,
    values,
    allChecked,
    someChecked,
    handleCheckboxChange,
    handleHeaderCheckboxChange,
    flattenPermissions,
  };
};
