import type { ReactNode } from "react";

export interface GridLoaderBreakpoints {
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
}

export interface ApiRequestFlowPropsI {
  showLoader?: boolean;
  hasError?: boolean;
  hasNoData?: boolean;
  children?: ReactNode;
  errorChildren?: ReactNode;
  noDataChildren?: ReactNode;
  errorButtonVisibility?: boolean;
  errorButtonClick?: () => void;
  hasNoDataImage?: boolean;
  noDataMessage?: string;
  noDataHeight?: string;
  hasErrorImage?: boolean;
  errorMessage?: string;
  errorHeight?: string;
  isFormLoader?: boolean;
  loadersLength?: number;
  isRefetching?: boolean;
  skeletonComponent?: ReactNode;
  errorComponent?: ReactNode;
  noDataComponent?: ReactNode;
  gridLoader?: number | GridLoaderBreakpoints;
}
