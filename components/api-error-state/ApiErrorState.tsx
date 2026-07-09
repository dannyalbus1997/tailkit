"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";
import { Button } from "../buttons";
import type { IApiErrorStateProps } from "./ApiErrorState.interface";

const ApiErrorState = (props: IApiErrorStateProps) => {
  const {
    height = "50vh",
    className,
    imageVisibility = true,
    src = "/images/ApiErrorStateImg.png",
    messageVisibility = false,
    message = "No Data Found",
    children,
    buttonVisibility = false,
    buttonText = "Try Again",
    buttonClick = undefined,
    buttonProps,
  } = props;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-[0.8rem] overflow-hidden",
        className,
      )}
      style={{ height }}
    >
      {imageVisibility && (
        <div className="max-h-[40vh] shrink-0">
          <Image
            src={src}
            alt="No Data Found"
            width={2000}
            height={1600}
            className="h-full w-full object-contain"
          />
        </div>
      )}

      {messageVisibility &&
        (typeof message === "string" ? (
          <CustomTypography
            variant="xl"
            className="text-center text-neutral-400"
          >
            {message}
          </CustomTypography>
        ) : (
          message
        ))}

      {children}

      {buttonVisibility && (
        <Button
          size="small"
          variant="contained"
          onClick={buttonClick}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </div>
  );
};

export default ApiErrorState;
