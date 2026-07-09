import React from "react";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import type { TimerDisplayPropsI } from "./TimerDisplay.interface";
import { timerDisplayStyles } from "./TimerDisplay.styles";

export const TimerDisplay = (props: TimerDisplayPropsI) => {
  const { formattedTime, label = "Time Left:", className, children } = props;

  if (!formattedTime) return null;

  return (
    <div className={cn(timerDisplayStyles.container, className)}>
      <div className="flex flex-row items-center justify-between gap-[1.6rem]">
        <div className="flex flex-row items-center gap-[1.6rem]">
          <CustomTypography
            variant="textSm"
            className="font-normal text-muted"
          >
            {label}
          </CustomTypography>
          <CustomTypography
            variant="textMd"
            className="font-semibold text-muted"
          >
            {formattedTime}
          </CustomTypography>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default TimerDisplay;
