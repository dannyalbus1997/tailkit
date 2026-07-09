import type { SVGProps } from "react";

/**
 * Shared icon props. Icons render a plain inline `<svg>` whose paths use
 * `currentColor`, so color is controlled via the `text-*` utility on a
 * parent or `className`. `size` sets both width and height.
 */
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  size?: number | string;
}
