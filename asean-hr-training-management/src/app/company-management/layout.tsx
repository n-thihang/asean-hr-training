import React from "react";
import { Metadata } from "next";
import LayoutCustom from "@components/layout";
import { COMPANY_MANAGEMENT_ROUTES } from "@constants/*";

export const metadata: Metadata = {
  title: "Dashboard for company management",
  description: "Dashboard for company management",
};

export default function CompanyManagementRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LayoutCustom routes={COMPANY_MANAGEMENT_ROUTES}>{children}</LayoutCustom>;
}
