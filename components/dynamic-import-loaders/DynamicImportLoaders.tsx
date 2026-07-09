"use client";
import { CustomTypography } from "@components/custom-typography";
import { CommonLinearProgress } from "@components/progress-bars";
import type { DynamicImportLoadersI } from "./DynamicImportLoaders.interface";

/** Full-cover placeholder shown while a dynamically-imported module loads. */
const DynamicImportLoaders = ({ name = "" }: DynamicImportLoadersI) => {
  return (
    <div className="absolute inset-0 z-[99999] bg-background">
      <div className="relative left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 text-center">
        <CustomTypography variant="textMd" component="p" className="my-[0.8rem] text-foreground">
          {`Almost done fetching ${name} ! Please hang on minute`}
        </CustomTypography>
        <CommonLinearProgress variant="indeterminate" width="100%" />
      </div>
    </div>
  );
};

export default DynamicImportLoaders;
