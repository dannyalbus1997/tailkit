import { CustomSkeleton } from "../custom-skeleton";

export interface CustomTableSkeletonProps {
  length?: number;
}

/** Vertical stack of full-width skeleton rows. */
export const CustomTableSkeleton = ({ length = 4 }: CustomTableSkeletonProps) => {
  return (
    <div className="flex w-full flex-col gap-[1.6rem]">
      {Array.from({ length }).map((_, id) => (
        <CustomSkeleton key={`skeleton-${id}`} width="100%" />
      ))}
    </div>
  );
};

export default CustomTableSkeleton;
