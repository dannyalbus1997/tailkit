import type { ReactNode } from "react";
import type { ButtonProps } from "../buttons";
import type { TypographyVariant } from "../custom-typography";

export interface CustomAccordionPropsI {
  title?: string | ReactNode;
  subTitle?: string | ReactNode;
  children: ReactNode;
  className?: string;
  inlineHeaderRequired?: boolean;
  handleSubmit?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  buttonTitle?: string;
  showBtn?: boolean;
  disabled?: boolean;
  submitButtonProps?: ButtonProps;
  /** Custom icon rendered in place of the default +/- toggle. */
  accordionIcon?: ReactNode;
  extraIcon?: ReactNode;
  titleVariant?: TypographyVariant;
  /** Controlled expanded state. */
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  onChange?: (
    event: React.SyntheticEvent<Element, Event> | null,
    isExpanded: boolean,
  ) => void;
}
