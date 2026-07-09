import { cn } from "@utils";
import { CustomLoadingButton } from "../custom-loading-button";

export interface ActionsLoadingButtonsProps {
  handleSubmitButton?: () => void;
  handleCancelButton?: () => void;
  cancelButtonText?: string;
  submitButtonText?: string;
  showSubmitLoader?: boolean;
  disabledSubmitButton?: boolean;
  disabledCancelButton?: boolean;
  hasBorder?: boolean;
  justifyContent?: "flex-end" | "flex-start" | "center" | "space-between";
  showCancelButton?: boolean;
  showSubmitButton?: boolean;
}

const justifyClass: Record<
  NonNullable<ActionsLoadingButtonsProps["justifyContent"]>,
  string
> = {
  "flex-end": "justify-end",
  "flex-start": "justify-start",
  center: "justify-center",
  "space-between": "justify-between",
};

export const ActionsLoadingButtons = ({
  handleSubmitButton,
  handleCancelButton,
  cancelButtonText = "Cancel",
  submitButtonText = "Submit",
  showSubmitLoader = false,
  disabledSubmitButton = showSubmitLoader,
  disabledCancelButton = showSubmitLoader,
  hasBorder = false,
  justifyContent = "flex-end",
  showCancelButton = true,
  showSubmitButton = true,
}: ActionsLoadingButtonsProps) => {
  return (
    <div
      className={cn(
        "mt-5 flex items-center gap-2 py-5",
        justifyClass[justifyContent],
        hasBorder && "border-t border-divider",
      )}
    >
      {showCancelButton && (
        <CustomLoadingButton
          primary={false}
          onClick={handleCancelButton}
          disabled={disabledCancelButton}
        >
          {cancelButtonText}
        </CustomLoadingButton>
      )}

      {showSubmitButton && (
        <CustomLoadingButton
          type="submit"
          loading={showSubmitLoader}
          disabled={disabledSubmitButton}
          onClick={handleSubmitButton}
        >
          {submitButtonText}
        </CustomLoadingButton>
      )}
    </div>
  );
};

export default ActionsLoadingButtons;
