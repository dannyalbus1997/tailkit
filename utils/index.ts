export * from "./cn";

/**
 * Convert a pixel value to rem. The app runs on a 62.5% root font-size
 * (1rem = 10px), so dividing by 10 preserves the original pixel size.
 */
export const pxToRem = (px: number): string => `${px / 10}rem`;
