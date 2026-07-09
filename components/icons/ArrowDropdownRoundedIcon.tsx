import { cn } from "@utils";
import type { IconProps } from "./icons.interface";

const ArrowDropdownRoundedIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("h-[24px] w-[24px]", className)}
    {...props}
  >
    <path
      d="M8.71 11.71l2.59 2.59c.39.39 1.02.39 1.41 0l2.59-2.59c.63-.63.18-1.71-.71-1.71H9.41c-.89 0-1.33 1.08-.7 1.71z"
      fill="currentColor"
    />
  </svg>
);

export default ArrowDropdownRoundedIcon;
