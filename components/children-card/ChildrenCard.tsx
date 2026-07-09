"use client";

import React, { type ReactNode } from "react";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";
import { Button, type ButtonProps } from "../buttons";

interface IChildrenCard {
  breadCrumbsChildren?: ReactNode;
  children: ReactNode;
  title: string;
  subtitle?: string;
  actionBtn?: boolean;
  actionBtnProps?: Partial<ButtonProps>;
  actionBtnTitle?: string;
  backgroundImageUrl?: string;
  navigationBar?: ReactNode;
  /** Extra classes applied to the scrollable content area. */
  className?: string;
  visibility?: boolean;
}

const ChildrenCard: React.FC<IChildrenCard> = (props: IChildrenCard) => {
  const {
    breadCrumbsChildren,
    children,
    title,
    subtitle,
    actionBtn = false,
    actionBtnProps = {
      variant: "contained",
      color: "primary",
      size: "small",
    },
    actionBtnTitle = "Action",
    backgroundImageUrl,
    navigationBar,
    className,
    visibility = true,
  } = props;

  if (!visibility) return <>{children}</>;

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-col items-start justify-between sm:flex-row">
        <div className="flex flex-col">
          {breadCrumbsChildren}
          <CustomTypography variant="xlBold" className="text-foreground">
            {title}
          </CustomTypography>
          {subtitle && (
            <CustomTypography
              variant="textMd"
              className="mt-[0.4rem] text-muted"
            >
              {subtitle}
            </CustomTypography>
          )}
        </div>
        <div>
          {actionBtn && <Button {...actionBtnProps}>{actionBtnTitle}</Button>}
          {navigationBar && <div>{navigationBar}</div>}
        </div>
      </div>

      <div
        className={cn(
          "mt-[1.2rem] flex flex-1 flex-col overflow-hidden rounded-[16px] p-[2.4rem] shadow-lg",
          backgroundImageUrl
            ? "bg-transparent bg-cover bg-center bg-no-repeat"
            : "bg-white",
        )}
        style={
          backgroundImageUrl
            ? { backgroundImage: `url(${backgroundImageUrl})` }
            : undefined
        }
      >
        <div
          className={cn(
            "flex-1 overflow-y-auto overflow-x-hidden",
            backgroundImageUrl && "backdrop-blur-[2px]",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default ChildrenCard;
