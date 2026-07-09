import type React from "react";

export interface SearchPropsI {
  label?: string;
  /** Called with the (debounced) search value. */
  setSearchBy?: (value: string) => void;
  width?: string | number;
  backgroundColor?: string;
  size?: string;
  endIconPosition?: string;
  startIconPosition?: string;
  startAdornment?: boolean;
  endAdornment?: boolean;
  minWidth?: string | number;
  /** Controlled input value. */
  value?: string;
  /** Fires immediately on every keystroke (before debounce). */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  /** Debounce window for `setSearchBy`, in ms. */
  debounceMs?: number;
}
