import React from "react";
import { cn } from "@utils";
import type { HtmlRendererPropsI } from "../DataDisplay.interface";

/**
 * Renders trusted HTML (e.g. Quill rich-text output) with sensible list,
 * alignment and scroll styling. Restores list markers that Tailwind's
 * preflight strips so pasted rich text looks correct.
 */
export const HtmlRenderer = (props: HtmlRendererPropsI) => {
  const { htmlContent, maxHeight = "none" } = props;

  return (
    <div
      className={cn(
        "my-[0.8rem] overflow-auto break-words py-[0.4rem] text-neutral-400",
        "[&::-webkit-scrollbar]:h-[2px] [&::-webkit-scrollbar]:w-[2px]",
        "[&_p.ql-align-center]:text-center [&_p.ql-align-right]:text-right [&_p.ql-align-left]:text-left",
        "[&_ol]:list-decimal [&_ol]:pl-[2rem] [&_ul]:list-disc [&_ul]:pl-[2rem]",
        "[&_li]:mb-[0.8rem]",
      )}
      style={{ maxHeight }}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export default HtmlRenderer;
