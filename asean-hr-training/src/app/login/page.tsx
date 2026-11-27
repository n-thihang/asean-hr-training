import type { Metadata } from "next";
import styles from "./page.module.scss";
import { openGraphImage } from "@constants/*";

// Static Metadata
export const metadata: Metadata = {
  title: "Login | Foundation-NextJS",
  description: "Login | Foundation-NextJS page description",
  icons: [
    {
      url: "/favicon.ico",
      type: "ico",
    },
    {
      url: "/assets/images/favicon.png",
      type: "icon",
    },
  ],
  openGraph: {
    ...openGraphImage,
    title: "Login | Foundation-NextJS",
  },
};
export default function Page() {
  return (
    <>
      <p className={styles.test}>Login Page</p>
    </>
  );
}
