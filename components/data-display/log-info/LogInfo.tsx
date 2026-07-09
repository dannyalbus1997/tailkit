import React from "react";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import type { LogInfoPropsI } from "./LogInfo.interface";

const weightClass = (weight: number): string =>
  weight >= 700
    ? "font-bold"
    : weight >= 600
      ? "font-semibold"
      : weight >= 500
        ? "font-medium"
        : "font-normal";

export const LogInfo = (props: LogInfoPropsI) => {
  const {
    performer,
    logType,
    log,
    logColor,
    fontWeight = 500,
    lineHeight = "2.4rem",
  } = props;

  const weight = weightClass(fontWeight);

  return (
    <CustomTypography
      variant="textSm"
      component="span"
      className={cn(weight, "text-foreground", logColor)}
      style={{ lineHeight }}
    >
      {performer}{" "}
      <span className={cn(weight, "text-muted")}>{logType} </span>
      <span className={cn(weight, "text-foreground", logColor)}>{log}</span>
    </CustomTypography>
  );
};

export default LogInfo;
