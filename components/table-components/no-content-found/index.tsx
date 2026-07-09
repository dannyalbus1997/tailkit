"use client";

import Image from "next/image";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import { Button } from "../../buttons";
import type { INoContentFoundProps } from "./no-content-found.interface";
import { NoDataIllustration } from "./no-data-illustration";

export function NoContentFound(props: INoContentFoundProps) {
  const {
    height = "50vh",
    className,
    imageVisibility = true,
    src,
    messageVisibility = true,
    message = "No Data Found",
    subMessage = "There's nothing to show here yet",
    children,
    buttonVisibility = false,
    buttonText = "Refresh",
    buttonClick,
    buttonProps,
  } = props;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 overflow-hidden",
        className,
      )}
      style={{ height }}
    >
      {imageVisibility && (
        <div className="flex w-full max-w-[420px] max-h-[40vh] shrink-0 justify-center">
          {src ? (
            <Image
              src={src}
              alt="No Data Found"
              width={2000}
              height={1600}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : (
            <NoDataIllustration />
          )}
        </div>
      )}

      {messageVisibility && (
        <div className="flex flex-col items-center gap-1 text-center">
          {typeof message === "string" ? (
            <CustomTypography variant="xsMedium" className="text-foreground">
              {message}
            </CustomTypography>
          ) : (
            message
          )}

          {subMessage &&
            (typeof subMessage === "string" ? (
              <CustomTypography variant="textSm" className="text-muted">
                {subMessage}
              </CustomTypography>
            ) : (
              subMessage
            ))}
        </div>
      )}

      {children}

      {buttonVisibility && (
        <Button
          size="small"
          variant="contained"
          onClick={() => buttonClick?.()}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </div>
  );
}
