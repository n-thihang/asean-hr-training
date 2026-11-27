import LayoutCustom from "@components/layout";
import { ADMIN_ROUTES } from "@constants/*";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Dashboard for admin",
  description: "Dashboard for admin",
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LayoutCustom routes={ADMIN_ROUTES}>{children}</LayoutCustom>;
}
