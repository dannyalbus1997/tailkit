"use client";

import { useState, useEffect, type JSX } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import ChevronRightIcon from "../../icons/ChevronRightIcon";
import SearchIcon from "../../icons/SearchIcon";
import { styles } from "./tabs.styles";

interface VerticalTabsProps<T extends Record<string, unknown>> {
  title: string;
  tabsArray: { name: string; count?: number; icon?: React.ReactNode }[];
  data: T[];
  filterKey: keyof T;
  renderContent: (filteredData: T[], activeTab: string) => JSX.Element;
  index?: number;
  onChange?: (value: number) => void;
  tabStyle?: string;
  isSearch?: boolean;
  setSearch?: (value: string) => void;
}

export default function VerticalTabs<T extends Record<string, unknown>>({
  tabsArray = [],
  data = [],
  filterKey,
  renderContent,
  index = 0,
  onChange = () => {},
  tabStyle,
  isSearch = false,
  setSearch = () => {},
}: VerticalTabsProps<T>): JSX.Element {
  const [value, setValue] = useState<number>(index);

  useEffect(() => {
    setValue(index);
  }, [index]);

  const filterFor = (tabName: string): T[] =>
    data.filter(
      (item) =>
        String(item[filterKey] ?? "").toLowerCase() === tabName.toLowerCase(),
    );

  return (
    <Tabs.Root
      orientation="vertical"
      value={String(value)}
      onValueChange={(v) => {
        const next = Number(v);
        setValue(next);
        onChange(next);
      }}
      className="flex flex-col gap-4 md:flex-row md:gap-6"
    >
      {/* LEFT SIDE TABS */}
      <div className={cn("w-full md:w-[26%]", tabStyle)}>
        {isSearch && (
          <div className="mb-4">
            <hr className="border-divider" />
            <div className="my-4 flex items-center gap-2 rounded-[10px] border border-divider px-3 py-2">
              <SearchIcon className="h-[1.8rem] w-[1.8rem] text-muted" />
              <input
                type="text"
                placeholder="Search"
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-[1.6rem] text-foreground outline-none placeholder:text-muted"
              />
            </div>
          </div>
        )}

        <div className={styles.tabsWrapper}>
          <Tabs.List className={styles.list}>
            {tabsArray.map((tab, i) => (
              <Tabs.Trigger key={i} value={String(i)} className={styles.tab}>
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span className={styles.iconWrap}>{tab.icon}</span>
                    <CustomTypography
                      variant="textMd"
                      className="truncate"
                    >
                      {tab.name.replace(/_/g, " ")}
                    </CustomTypography>
                  </div>
                  <span className="ml-2 flex shrink-0 items-center opacity-40 group-data-[state=active]:opacity-100">
                    <ChevronRightIcon className="h-[1.6rem] w-[1.6rem]" />
                  </span>
                </div>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="w-full md:w-[74%]">
        {tabsArray.map((tab, i) => (
          <Tabs.Content key={i} value={String(i)} className={styles.content}>
            <div className="mt-1">
              {renderContent(filterFor(tab.name), tab.name)}
            </div>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}
