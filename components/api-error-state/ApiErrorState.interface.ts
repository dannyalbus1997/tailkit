import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { ButtonProps } from "../buttons";

export interface IApiErrorStateProps {
  /** CSS height for the wrapper (e.g. "50vh"). */
  height?: string;
  className?: string;
  imageVisibility?: boolean;
  src?: string | StaticImageData;
  messageVisibility?: boolean;
  message?: string | ReactNode;
  children?: ReactNode;
  buttonVisibility?: boolean;
  buttonText?: string;
  buttonClick?: () => void;
  buttonProps?: Partial<ButtonProps>;
}
