/**
 * Typography variant → Tailwind class map, ported 1:1 from the MUI theme
 * (`temp/theme/create-typography.ts`). Sizes are in rem on the 62.5% root
 * (1rem = 10px), so `text-[1.6rem]` renders as 16px — matching the original.
 * Note: MUI "Medium" weight is 600 (font-semibold), not 500.
 */
export type TypographyVariant =
  | "3xl" | "3xlMedium" | "3xlBold"
  | "2xl" | "2xlMedium" | "2xlBold"
  | "XL" | "XLMedium" | "XLBold"
  | "lg" | "lgMedium" | "lgBold"
  | "md" | "mdMedium" | "mdBold"
  | "sm" | "smMedium" | "smBold"
  | "xs" | "xsMedium" | "xsBold"
  | "xl" | "xlMedium" | "xlBold"
  | "textLg" | "textLgMedium" | "textLgBold"
  | "textMd" | "textMdMedium" | "textMdBold"
  | "textSm" | "textSmMedium" | "textSmBold"
  | "textXs" | "textXsMedium" | "textXsBold"
  | "text2Xs" | "text2XsMedium" | "text2XsBold"
  | "text3Xs" | "text3XsMedium" | "text3XsBold"
  | "text13" | "text13Medium" | "text13Bold"
  | "textXss"
  | "sidebarBrand" | "sidebarSection" | "sidebarBadge"
  | "titleSerif";

export const typographyVariants: Record<TypographyVariant, string> = {
  "3xl": "text-[9rem] font-normal leading-[1.1]",
  "3xlMedium": "text-[9rem] font-semibold leading-[1.1]",
  "3xlBold": "text-[9rem] font-bold leading-[1.1]",
  "2xl": "text-[7.2rem] font-normal leading-[1.32]",
  "2xlMedium": "text-[7.2rem] font-semibold leading-[1.32]",
  "2xlBold": "text-[7.2rem] font-bold leading-[1.32]",
  XL: "text-[6rem] font-normal leading-[1.32]",
  XLMedium: "text-[6rem] font-semibold leading-[1.32]",
  XLBold: "text-[6rem] font-bold leading-[1.32]",
  lg: "text-[4.8rem] font-normal leading-[1.32]",
  lgMedium: "text-[4.8rem] font-semibold leading-[1.32]",
  lgBold: "text-[4.8rem] font-bold leading-[1.32]",
  md: "text-[3.6rem] font-normal leading-[1.32]",
  mdMedium: "text-[3.6rem] font-semibold leading-[1.32]",
  mdBold: "text-[3.6rem] font-bold leading-[1.32]",
  sm: "text-[3rem] font-normal leading-[1.32]",
  smMedium: "text-[3rem] font-semibold leading-[1.32]",
  smBold: "text-[3rem] font-bold leading-[1.32]",
  xs: "text-[2.4rem] font-normal leading-[1.32]",
  xsMedium: "text-[2.4rem] font-semibold leading-[1.32]",
  xsBold: "text-[2.4rem] font-bold leading-[1.32]",
  xl: "text-[2rem] font-normal leading-[1.5]",
  xlMedium: "text-[2rem] font-semibold leading-[1.5]",
  xlBold: "text-[2rem] font-bold leading-[1.5]",
  textLg: "text-[1.8rem] font-normal leading-[1.55]",
  textLgMedium: "text-[1.8rem] font-semibold leading-[1.55]",
  textLgBold: "text-[1.8rem] font-bold leading-[1.55]",
  textMd: "text-[1.6rem] font-normal leading-[1.5]",
  textMdMedium: "text-[1.6rem] font-semibold leading-[1.5]",
  textMdBold: "text-[1.6rem] font-bold leading-[1.5]",
  textSm: "text-[1.4rem] font-normal leading-[1.4]",
  textSmMedium: "text-[1.4rem] font-semibold leading-[1.4]",
  textSmBold: "text-[1.4rem] font-bold leading-[1.4]",
  textXs: "text-[1.2rem] font-normal leading-[1.4]",
  textXsMedium: "text-[1.2rem] font-semibold leading-[1.4]",
  textXsBold: "text-[1.2rem] font-bold leading-[1.4]",
  text2Xs: "text-[1.1rem] font-normal leading-[1.4]",
  text2XsMedium: "text-[1.1rem] font-semibold leading-[1.4]",
  text2XsBold: "text-[1.1rem] font-bold leading-[1.4]",
  text3Xs: "text-[1rem] font-normal leading-[1.4]",
  text3XsMedium: "text-[1rem] font-semibold leading-[1.4]",
  text3XsBold: "text-[1rem] font-bold leading-[1.4]",
  text13: "text-[1.3rem] font-normal leading-[1.4]",
  text13Medium: "text-[1.3rem] font-normal leading-[1.4]",
  text13Bold: "text-[1.3rem] font-bold leading-[1.4]",
  textXss: "text-[0.9rem] font-normal leading-[1.4]",
  sidebarBrand: "text-[0.992rem] font-semibold leading-[1.2]",
  sidebarSection: "text-[0.96rem] font-semibold leading-[1.4]",
  sidebarBadge: "text-[1rem] font-semibold leading-none",
  titleSerif: "text-[3.2rem] font-normal leading-none font-serif",
};
