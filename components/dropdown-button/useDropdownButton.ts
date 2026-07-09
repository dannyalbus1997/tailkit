import React, { useCallback, useState } from "react";
import type {
  DropdownButtonCloseMenuI,
  DropdownButtonPropsI,
  DropdownOptionI,
} from "./dropdown-button.interface";

export const useDropdownButton = (props: DropdownButtonPropsI) => {
  const { onMenuItemClick } = props;
  const [open, setOpen] = useState<boolean>(false);

  const handleClose: DropdownButtonCloseMenuI = useCallback(() => {
    setOpen(false);
  }, []);

  const handleMenuItemClick = useCallback(
    (option: DropdownOptionI, event?: React.SyntheticEvent) => {
      event?.stopPropagation();

      if (onMenuItemClick) {
        onMenuItemClick(event);
        handleClose(event);
        return;
      }

      if (option?.handleClick) {
        option.handleClick(handleClose);
      } else {
        handleClose(event);
      }
    },
    [onMenuItemClick, handleClose],
  );

  return {
    open,
    setOpen,
    handleClose,
    handleMenuItemClick,
  };
};
