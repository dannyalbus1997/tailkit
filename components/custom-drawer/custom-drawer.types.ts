import type { ReactNode } from "react";

export type DrawerButtonVariant = "contained" | "outlined" | "text";

export interface CustomDrawerPropsI {
  isDrawerOpen: boolean;
  onClose?: () => void;
  children: ReactNode;
  title?: string | ReactNode;
  okText?: string;
  isOk?: boolean;
  cancelText?: string;
  footer?: boolean;
  submitHandler?: () => void | Promise<void>;
  footerActionText?: string;
  footerResetIcon?: ReactNode;
  onFooterActionSubmit?: () => void | Promise<void>;
  showResetIcon?: boolean;
  isCancel?: boolean;
  isFooterFeature?: boolean;
  isFooterFeatureText?: string;
  isFooterFeatureHandler?: () => void | Promise<void>;
  titleIcon?: ReactNode;
  titleProps?: React.HTMLAttributes<HTMLSpanElement>;
  isLoading?: boolean;
  headerIcon?: ReactNode;
  isDisabled?: boolean;
  cancelBtnHandler?: () => void;
  variant?: DrawerButtonVariant;
  disabledCancelBtn?: boolean;
  isFooterFeatureDisabled?: boolean;
  zIndex?: number;
  isFooterSection?: boolean;
  isCancelIcon?: boolean;
  isNotificationIcon?: boolean;
  handlerNotification?: () => void | Promise<void>;
  handleSettingsClick?: () => void | Promise<void>;
  isSettingsIcon?: boolean;
  "data-testid"?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
}
