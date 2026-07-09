import type React from "react";

export type ModalButtonColor =
  | "primary"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "error";

export interface ModalAcceptButtonProps {
  color?: ModalButtonColor;
  variant?: "contained" | "outlined" | "text";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export interface ModalProps {
  maxWidth?: "xl" | "lg" | "md" | "sm" | "xs";
  isLoading?: boolean;
  open?: boolean;
  onClose?: () => void;
  headerIcon?: React.ReactNode;
  title?: React.ReactNode;
  message?: React.ReactNode;
  acceptText?: string;
  acceptButtonProps?: ModalAcceptButtonProps;
  onAccept?: () => void;
  customAcceptComponent?: React.ReactNode;
  rejectText?: string;
  onReject?: () => void;
  hideFooter?: boolean;
  children?: React.ReactNode;
  titleProps?: React.HTMLAttributes<HTMLDivElement>;
  hideAcceptBtn?: boolean;
  hideCancelBtn?: boolean;
  closeIconChange?: boolean;
  buttonIcon?: React.ReactNode;
  disableCancelButton?: boolean;
  header?: boolean;
  size?: "small" | "medium" | "large";
  acceptButtonDisabled?: boolean;
  cancelBtnDisabled?: boolean;
  dialogAction?: React.ReactNode;
  isSubmitButton?: boolean;
  className?: string;
}
