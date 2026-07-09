"use client";

import React, { useState, Children, useEffect, type JSX } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@utils";
import { styles } from "./tabs.styles";

interface Props {
  tabsArray?: string[] | { name: string; icon?: React.ReactNode }[];
  iconPosition?: "start" | "end";
  permissionsArray?: unknown[];
  children?: React.ReactNode;
  index?: number | null;
  onChange?: (newValue: number) => void;
}

export default function HorizontalTabs({
  tabsArray = [],
  iconPosition = "start",
  children,
  index,
  onChange = () => {},
}: Props): JSX.Element {
  const tabChildren = Children.toArray(children);
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    if (index != null) setValue(index);
  }, [index]);

  return (
    <Tabs.Root
      value={String(value)}
      onValueChange={(v) => {
        const next = Number(v);
        setValue(next);
        onChange(next);
      }}
    >
      <div className={cn("tab_wrapper", styles.tabsWrapper)}>
        <Tabs.List className={styles.list}>
          {tabsArray.map((tab, i) => {
            const label = typeof tab === "string" ? tab : tab?.name;
            const icon = typeof tab === "object" ? tab?.icon : null;
            return (
              <Tabs.Trigger
                key={i}
                value={String(i)}
                className={cn(styles.tab, "inline-flex items-center gap-2")}
              >
                {icon && iconPosition === "start" && icon}
                {label}
                {icon && iconPosition === "end" && icon}
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>
      </div>

      {tabChildren.map((child, i) => (
        <Tabs.Content key={i} value={String(i)}>
          {child}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
