import React from "react";
import { cn } from "@utils";
import type { CustomListItemPropsI } from "../CustomList.interface";

/** Tailwind port of MUI `<ListItem>` — a flex `li` row. */
const CustomListItem = ({
  children,
  component: Component = "li",
  alignItems = "center",
  autoFocus = false,
  dense = false,
  disableGutters = false,
  disablePadding = false,
  divider = false,
  className,
  ...rest
}: CustomListItemPropsI) => {
  void autoFocus;
  return (
    <Component
      className={cn(
        "relative box-border flex w-full text-left",
        alignItems === "flex-start" ? "items-start" : "items-center",
        !disablePadding && (dense ? "py-[0.4rem]" : "py-[0.8rem]"),
        !disablePadding && !disableGutters && "px-[1.6rem]",
        divider && "border-b border-divider",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default CustomListItem;
