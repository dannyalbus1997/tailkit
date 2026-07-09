"use client";

import { useCallback } from "react";
import { cn } from "@utils";

const defaultButtons = ["Txt", "Img", "Vid", "Aud"];

export interface ButtonGroupsProps {
  ariaLabel?: string;
  selected?: string;
  setSelected?: (type: string) => void;
  buttonsData?: string[];
}

export const ButtonGroups = ({
  ariaLabel = "Media type selection",
  selected = "",
  setSelected,
  buttonsData = defaultButtons,
}: ButtonGroupsProps) => {
  const setSelectedHandler = useCallback(
    (type: string) => () => setSelected?.(type),
    [setSelected],
  );

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-2 rounded-[10px] bg-signal-50 p-1"
    >
      {buttonsData.map((type) => {
        const isActive = selected === type;
        return (
          <button
            key={type}
            type="button"
            onClick={setSelectedHandler(type)}
            className={cn(
              "rounded-lg px-4 py-1.5 text-[1.4rem] font-medium text-signal-600 transition-colors",
              isActive
                ? "bg-white font-bold shadow-sm ring-2 ring-signal-500"
                : "bg-transparent hover:bg-signal-100",
            )}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
};

export default ButtonGroups;
