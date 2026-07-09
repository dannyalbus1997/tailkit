"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";
import CheckboxIcon from "../icons/CheckboxIcon";
import PlusIcon from "../icons/PlusIcon";
import MinusAccordionIcon from "../icons/MinusAccordionIcon";
import type {
  RolesPermissionAccordionPropsI,
  NestedAccordionProps,
} from "./RolesPermissionAccordion.interface";
import { rolesPermissionAccordionStyles } from "./RolesPermissionAccordion.styles";
import { useRolesPermissionAccordion } from "./useRolesPermissionAccordion";
import { useNestedPermissionAccordion } from "./useNestedPermissionAccordion";

const ITEM_VALUE = "item";

interface PermissionCheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
}

const PermissionCheckbox = ({
  checked,
  indeterminate = false,
  onChange,
}: PermissionCheckboxProps) => (
  <span
    role="checkbox"
    aria-checked={indeterminate ? "mixed" : checked}
    tabIndex={0}
    onClick={(e) => {
      e.stopPropagation();
      onChange(!checked);
    }}
    onKeyDown={(e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        onChange(!checked);
      }
    }}
    className="inline-flex cursor-pointer items-center"
  >
    {checked ? (
      <CheckboxIcon className="h-4 w-4 text-signal-700" />
    ) : indeterminate ? (
      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] border-2 border-signal-700 bg-signal-700">
        <span className="h-[2px] w-2 rounded bg-white" />
      </span>
    ) : (
      <span className="h-4 w-4 rounded-[4px] border-2 border-neutral-400 bg-white" />
    )}
  </span>
);

const ExpandToggleIcon = () => (
  <span className={rolesPermissionAccordionStyles.expandIconWrapper}>
    <PlusIcon
      className={cn(
        rolesPermissionAccordionStyles.expandIcon,
        "text-neutral-900 group-data-[state=open]:hidden",
      )}
    />
    <MinusAccordionIcon
      className={cn(
        rolesPermissionAccordionStyles.expandIcon,
        "hidden text-neutral-900 group-data-[state=open]:block",
      )}
    />
  </span>
);

const NestedPermissionAccordion: React.FC<NestedAccordionProps> = (props) => {
  const {
    permissionItem,
    depth,
    parentHandleCheckboxChange,
    parentFlattenPermissions,
    checkboxItemsSpacing = 2,
    maxDepth = 5,
    sxParentAccordion,
    sxAccordionSummary,
    sxAccordionDetails,
    titleVariant,
    disabled,
    values: controlledValues,
    onValuesChange,
    expanded: controlledExpanded,
    setExpanded: setControlledExpanded,
    onChange,
  } = props;

  const {
    values,
    hasChildren,
    isChecked,
    someChildrenChecked,
    currentExpanded,
    setIsHovered,
    handleChange,
  } = useNestedPermissionAccordion(props);

  const gap = rolesPermissionAccordionStyles.checkboxItemsGap(
    checkboxItemsSpacing,
  );

  const renderChildren = (): React.ReactNode => {
    if (!hasChildren || depth + 1 > maxDepth) return null;

    return (
      <div
        className={rolesPermissionAccordionStyles.checkboxItemsContainer}
        style={{ gap }}
      >
        {permissionItem.children!.map((childItem) => {
          const childHasChildren =
            childItem.children && childItem.children.length > 0;
          if (childHasChildren) {
            return (
              <NestedPermissionAccordion
                key={childItem.value}
                permissionItem={childItem}
                depth={depth + 1}
                parentValues={values}
                parentHandleCheckboxChange={parentHandleCheckboxChange}
                parentFlattenPermissions={parentFlattenPermissions}
                checkboxItemsSpacing={checkboxItemsSpacing}
                maxDepth={maxDepth}
                sxParentAccordion={sxParentAccordion}
                sxAccordionSummary={sxAccordionSummary}
                sxAccordionDetails={sxAccordionDetails}
                titleVariant={titleVariant}
                disabled={disabled}
                values={controlledValues}
                onValuesChange={onValuesChange}
                expanded={controlledExpanded}
                setExpanded={setControlledExpanded}
                onChange={onChange}
              />
            );
          }
          const childDirectValue = values[childItem.value] === true;
          return (
            <div
              key={childItem.value}
              className={rolesPermissionAccordionStyles.checkboxItemWrapper}
            >
              <label className={rolesPermissionAccordionStyles.formControlLabel}>
                <PermissionCheckbox
                  checked={childDirectValue}
                  onChange={(checked) =>
                    parentHandleCheckboxChange(childItem.value, checked, childItem)
                  }
                />
                <CustomTypography
                  variant="textSm"
                  className={rolesPermissionAccordionStyles.labelTypography}
                >
                  {childItem.label}
                </CustomTypography>
              </label>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Accordion.Root
      type="single"
      collapsible
      disabled={disabled}
      value={currentExpanded ? ITEM_VALUE : ""}
      onValueChange={(v) => handleChange(null, v === ITEM_VALUE)}
      className={rolesPermissionAccordionStyles.accordionParent({ depth })}
    >
      <Accordion.Item value={ITEM_VALUE} className="border-none">
        <Accordion.Header
          className={rolesPermissionAccordionStyles.accordionSummary}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={rolesPermissionAccordionStyles.headerContainer}>
            <div className={rolesPermissionAccordionStyles.titleContainer}>
              <Accordion.Trigger
                className={rolesPermissionAccordionStyles.expandIconButton}
              >
                <ExpandToggleIcon />
              </Accordion.Trigger>
              <CustomTypography variant={titleVariant || "textMd"}>
                {permissionItem.label}
              </CustomTypography>
            </div>
            <div className={rolesPermissionAccordionStyles.checkboxContainer}>
              <PermissionCheckbox
                checked={isChecked}
                indeterminate={someChildrenChecked}
                onChange={(checked) =>
                  parentHandleCheckboxChange(
                    permissionItem.value,
                    checked,
                    permissionItem,
                  )
                }
              />
            </div>
          </div>
        </Accordion.Header>
        <Accordion.Content
          className={cn(
            "overflow-hidden transition-all",
            rolesPermissionAccordionStyles.accordionDetails({ hasChildren }),
          )}
        >
          {renderChildren()}
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

const RolesPermissionAccordion: React.FC<RolesPermissionAccordionPropsI> = (
  props: RolesPermissionAccordionPropsI,
) => {
  const {
    title,
    permissions,
    checkboxItemsSpacing = 2,
    maxDepth = 5,
    sxParentAccordion,
    sxAccordionSummary,
    sxAccordionDetails,
    titleVariant,
    disabled,
    values: controlledValues,
    onValuesChange,
    expanded: controlledExpanded,
    setExpanded: setControlledExpanded,
    onChange,
  } = props;

  const {
    currentExpanded,
    setIsHovered,
    handleChange,
    values,
    allChecked,
    someChecked,
    handleCheckboxChange,
    handleHeaderCheckboxChange,
    flattenPermissions,
  } = useRolesPermissionAccordion(props);

  const hasAnyChildren = permissions.some(
    (item) => item.children && item.children.length > 0,
  );

  const gap = rolesPermissionAccordionStyles.checkboxItemsGap(
    checkboxItemsSpacing,
  );

  const renderPermissionItems = (): React.ReactNode =>
    permissions.map((item) => {
      const hasChildren = item.children && item.children.length > 0;

      if (hasChildren) {
        return (
          <NestedPermissionAccordion
            key={item.value}
            permissionItem={item}
            depth={0}
            parentValues={values}
            parentHandleCheckboxChange={handleCheckboxChange}
            parentFlattenPermissions={flattenPermissions}
            checkboxItemsSpacing={checkboxItemsSpacing}
            maxDepth={maxDepth}
            sxParentAccordion={sxParentAccordion}
            sxAccordionSummary={sxAccordionSummary}
            sxAccordionDetails={sxAccordionDetails}
            titleVariant={titleVariant}
            disabled={disabled}
            values={controlledValues}
            onValuesChange={onValuesChange}
            expanded={controlledExpanded}
            setExpanded={setControlledExpanded}
            onChange={onChange}
          />
        );
      }

      const directValue = values[item.value] === true;
      return (
        <div
          key={item.value}
          className={rolesPermissionAccordionStyles.checkboxItemWrapper}
        >
          <label className={rolesPermissionAccordionStyles.formControlLabel}>
            <PermissionCheckbox
              checked={directValue}
              onChange={(checked) =>
                handleCheckboxChange(item.value, checked, item)
              }
            />
            <CustomTypography
              variant="textSm"
              className={rolesPermissionAccordionStyles.labelTypography}
            >
              {item.label}
            </CustomTypography>
          </label>
        </div>
      );
    });

  return (
    <Accordion.Root
      type="single"
      collapsible
      disabled={disabled}
      value={currentExpanded ? ITEM_VALUE : ""}
      onValueChange={(v) => handleChange(null, v === ITEM_VALUE)}
      className={rolesPermissionAccordionStyles.accordionParent()}
    >
      <Accordion.Item value={ITEM_VALUE} className="border-none">
        <Accordion.Header
          className={rolesPermissionAccordionStyles.accordionSummary}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={rolesPermissionAccordionStyles.headerContainer}>
            <div className={rolesPermissionAccordionStyles.titleContainer}>
              <Accordion.Trigger
                className={rolesPermissionAccordionStyles.expandIconButton}
              >
                <ExpandToggleIcon />
              </Accordion.Trigger>
              <CustomTypography
                variant={titleVariant || "textMd"}
                className="text-primary-dark"
              >
                {title}
              </CustomTypography>
            </div>
            <div className={rolesPermissionAccordionStyles.checkboxContainer}>
              <PermissionCheckbox
                checked={allChecked}
                indeterminate={someChecked}
                onChange={(checked) => handleHeaderCheckboxChange(checked)}
              />
            </div>
          </div>
        </Accordion.Header>
        <Accordion.Content
          className={cn(
            "overflow-hidden transition-all",
            rolesPermissionAccordionStyles.accordionDetails({
              hasChildren: hasAnyChildren,
            }),
          )}
        >
          <div
            className={rolesPermissionAccordionStyles.checkboxItemsContainer}
            style={{ gap }}
          >
            {renderPermissionItems()}
          </div>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
};

export default RolesPermissionAccordion;
