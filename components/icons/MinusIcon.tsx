import { cn } from "@utils";
import type { IconProps } from "./icons.interface";

const MinusIcon = ({ className, size, ...props }: IconProps) => (
  <svg
    width={size ?? 24}
    height={size ?? 24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("h-[2.4rem] w-[2.4rem]", className)}
    {...props}
  >
    <path
      d="M5 12h14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default MinusIcon;
