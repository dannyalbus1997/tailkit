import { IsFetching, NoContentFound } from "../table-components";
import { TableSkeleton } from "../skeletons";
import type {
  ApiRequestFlowPropsI,
  GridLoaderBreakpoints,
} from "./ApiRequestFlow.interface";

export const ApiRequestFlow = (props: ApiRequestFlowPropsI) => {
  const {
    showLoader = false,
    hasError = false,
    hasNoData = false,
    children = null,
    errorChildren = null,
    errorButtonVisibility = true,
    errorButtonClick,
    noDataChildren = null,
    hasNoDataImage = true,
    noDataMessage = "",
    hasErrorImage = true,
    errorMessage = "",
    errorHeight = "50vh",
    noDataHeight = errorHeight,
    isFormLoader = false,
    loadersLength = 4,
    gridLoader = 12,
    isRefetching = false,
  } = props;

  const grid: GridLoaderBreakpoints =
    typeof gridLoader === "number" ? { sm: gridLoader } : gridLoader;
  const base = typeof gridLoader === "number" ? gridLoader : undefined;

  const {
    skeletonComponent = (
      <TableSkeleton
        isFormLoader={isFormLoader}
        length={loadersLength}
        sm={grid.sm}
        md={grid.md ?? base}
        lg={grid.lg ?? base}
        xl={grid.xl ?? base}
      />
    ),
    errorComponent = (
      <NoContentFound
        buttonVisibility={errorButtonVisibility}
        buttonClick={errorButtonClick}
        message={errorMessage}
        imageVisibility={hasErrorImage}
        height={errorHeight}
        messageVisibility={!!errorMessage?.length}
      >
        {errorChildren}
      </NoContentFound>
    ),
    noDataComponent = (
      <NoContentFound
        message={noDataMessage}
        imageVisibility={hasNoDataImage}
        height={noDataHeight}
        messageVisibility={!!noDataMessage?.length}
      >
        {noDataChildren}
      </NoContentFound>
    ),
  } = props;

  if (showLoader) return <>{skeletonComponent}</>;

  if (hasError) return <>{errorComponent}</>;

  if (hasNoData) return <>{noDataComponent}</>;

  return (
    <div className="relative">
      {isRefetching && <IsFetching isFetching={isRefetching} />}
      {children}
    </div>
  );
};

export default ApiRequestFlow;
