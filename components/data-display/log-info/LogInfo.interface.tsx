import type React from "react";

export interface LogInfoPropsI {
  performer: React.ReactNode;
  logType: React.ReactNode;
  log: React.ReactNode;
  logProps?: Record<string, unknown>;
  /** Extra classes applied to the performer / log text. */
  logColor?: string;
  fontWeight?: number;
  lineHeight?: string;
}
