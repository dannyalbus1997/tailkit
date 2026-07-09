import Button, { type ButtonProps } from "../custom-button/CustomButton";

export interface CustomLoadingButtonProps extends Omit<ButtonProps, "variant"> {
  /** Convenience flag: primary → contained, otherwise outlined. */
  primary?: boolean;
  variant?: ButtonProps["variant"];
}

export const CustomLoadingButton = ({
  primary = true,
  variant,
  color = "primary",
  type = "button",
  loading = false,
  disabled = false,
  children,
  ...rest
}: CustomLoadingButtonProps) => {
  return (
    <Button
      variant={variant ?? (primary ? "contained" : "outlined")}
      color={color}
      type={type}
      loading={loading}
      disabled={disabled}
      {...rest}
    >
      {children}
    </Button>
  );
};

export default CustomLoadingButton;
