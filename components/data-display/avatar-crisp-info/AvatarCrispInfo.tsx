"use client";

import React from "react";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import type { TypographyVariant } from "../../custom-typography/variants";

export interface AvatarCrispInfoProps {
  isWrap?: "wrap" | "nowrap";
  avatarSrc?: string;
  avatarWidth?: number | string;
  avatarHeight?: number | string;
  avatarVariant?: string;
  name?: React.ReactNode;
  nameInitial?: string;
  email?: React.ReactNode;
  handleNameClick?: React.MouseEventHandler<HTMLElement>;
  isNameCapital?: boolean;
  optionDetail?: React.ReactNode;
  nameVariant?: TypographyVariant;
  handleClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const AvatarCrispInfo = (props: AvatarCrispInfoProps) => {
  const {
    isWrap = "nowrap",
    name = "---",
    email,
    handleNameClick = undefined,
    isNameCapital = true,
    optionDetail,
    nameVariant = "textSm",
    handleClick = undefined,
  } = props;

  return (
    <div
      className={cn(
        "flex flex-row items-center gap-[0.8rem]",
        isWrap === "wrap" ? "flex-wrap" : "flex-nowrap",
      )}
      onClick={handleClick}
    >
      <div>
        <CustomTypography
          variant={nameVariant}
          component="div"
          onClick={handleNameClick}
          className={isNameCapital ? "capitalize" : "normal-case"}
        >
          {name}
        </CustomTypography>
        {!!email && (
          <CustomTypography variant="textXs" component="div">
            {email}
          </CustomTypography>
        )}
        {!!optionDetail && (
          <CustomTypography variant="text2Xs" component="div">
            {optionDetail}
          </CustomTypography>
        )}
      </div>
    </div>
  );
};

export default AvatarCrispInfo;
