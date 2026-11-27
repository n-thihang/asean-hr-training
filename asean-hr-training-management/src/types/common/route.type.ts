import React from "react";

export type RouteType = {
  key: string;
  label: string;
  // icon?: (isSelected: boolean) => React.ReactNode;
  icon?: React.ReactNode; // or React.Element if you prefer to be more specific
  children?: RouteType[];
};
