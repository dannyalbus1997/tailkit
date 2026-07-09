import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import type { ButtonProps } from "../../buttons";

export interface INoContentFoundProps {
  height?: string;
  className?: string;
  imageVisibility?: boolean;
  src?: string | StaticImageData;
  messageVisibility?: boolean;
  message?: string | ReactNode;
  subMessage?: string | ReactNode;
  children?: ReactNode;
  buttonVisibility?: boolean;
  buttonText?: string;
  buttonClick?: () => void;
  buttonProps?: ButtonProps;
}
