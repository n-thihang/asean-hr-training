import React from "react";
import { Metadata } from "next";
import LayoutCustom from "@components/layout";
import { COMPANY_USER_ROUTES } from "@constants/*";

export const metadata: Metadata = {
  title: "Dashboard for company user",
  description: "Dashboard for company user",
};

export default function CompanyUserRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LayoutCustom routes={COMPANY_USER_ROUTES}>{children}</LayoutCustom>;
}
