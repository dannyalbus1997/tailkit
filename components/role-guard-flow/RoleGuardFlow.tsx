import React from "react";
import { ApiErrorState } from "../api-error-state";

export interface RoleGuardFlowProps {
  /** Map of role → component to render for that role. */
  componentsMap?: Record<string, React.ComponentType>;
  userRole?: string;
}

export const RoleGuardFlow = ({
  componentsMap = {},
  userRole = "",
}: RoleGuardFlowProps) => {
  const Component = componentsMap?.[userRole];

  if (Component) return <Component />;

  return (
    <ApiErrorState
      message="You are not authorized to access this page"
      messageVisibility
    />
  );
};

export default RoleGuardFlow;
