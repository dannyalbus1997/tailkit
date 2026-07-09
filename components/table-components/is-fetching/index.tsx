"use client";

import React, { type JSX } from "react";

interface IIsFetchingProps {
  isFetching: boolean;
}

const Spinner = () => (
  <svg
    className="h-10 w-10 animate-spin text-primary"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-90"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

export function IsFetching({ isFetching }: IIsFetchingProps): JSX.Element {
  if (!isFetching) return <></>;

  return (
    <div className="absolute inset-0 z-[999] flex items-center justify-center bg-surface/75">
      <Spinner />
    </div>
  );
}
