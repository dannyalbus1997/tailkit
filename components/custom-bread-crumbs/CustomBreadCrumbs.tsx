import React from "react";
import Link from "next/link";
import { CustomTypography } from "../custom-typography";

interface BreadcrumbObjectTypes {
  key: string;
  value: string;
  link?: string;
}
interface BreadcrumbArrayTypes {
  breadcrumbs: BreadcrumbObjectTypes[];
}

const NavigateNextIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="mx-[0.8rem] h-[1.8rem] w-[1.8rem] shrink-0 text-muted"
  >
    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor" />
  </svg>
);

const CustomBreadCrumbs: React.FC<BreadcrumbArrayTypes> = ({
  breadcrumbs,
}: BreadcrumbArrayTypes) => {
  return (
    <div className="flex items-center justify-between">
      <nav aria-label="breadcrumb">
        <ol className="m-0 flex list-none items-center p-0">
          {breadcrumbs?.map((item: BreadcrumbObjectTypes, index: number) => (
            <li key={item?.key} className="flex items-center">
              {index > 0 && <NavigateNextIcon />}
              <Link
                href={`${item.link}`}
                className="flex items-center text-inherit no-underline"
              >
                <CustomTypography variant="textSm" className="font-medium">
                  {item.value}
                </CustomTypography>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default CustomBreadCrumbs;
