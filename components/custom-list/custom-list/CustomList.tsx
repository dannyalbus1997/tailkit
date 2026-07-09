import React from "react";
import { cn } from "@utils";
import type { CustomListPropsI } from "../CustomList.interface";

/** Tailwind port of MUI `<List>` — a padded, unstyled `ul` by default. */
const CustomList = ({
  children,
  component: Component = "ul",
  dense = false,
  disablePadding = false,
  subheader = null,
  className,
  ...rest
}: CustomListPropsI) => {
  return (
    <Component
      className={cn(
        "relative m-0 list-none",
        !disablePadding && (dense ? "py-[0.4rem]" : "py-[0.8rem]"),
        className,
      )}
      {...rest}
    >
      {subheader}
      {children}
    </Component>
  );
};

export default CustomList;
