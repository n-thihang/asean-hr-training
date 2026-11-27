import localFont from "next/font/local";

export const yakuHanJP = localFont({
  src: [
    {
      path: "./YakuHanJP-Thin.woff2",
      style: "normal",
      weight: "100",
    },
    {
      path: "./YakuHanJP-ExtraLight.woff2",
      style: "normal",
      weight: "200",
    },
    {
      path: "./YakuHanJP-Light.woff2",
      style: "normal",
      weight: "300",
    },
    {
      path: "./YakuHanJP-Regular.woff2",
      style: "normal",
      weight: "400",
    },
    {
      path: "./YakuHanJP-Medium.woff2",
      style: "normal",
      weight: "500",
    },
    {
      path: "./YakuHanJP-SemiBold.woff2",
      style: "normal",
      weight: "600",
    },
    {
      path: "./YakuHanJP-Bold.woff2",
      style: "normal",
      weight: "700",
    },
    {
      path: "./YakuHanJP-ExtraBold.woff2",
      style: "normal",
      weight: "800",
    },
    {
      path: "./YakuHanJP-Black.woff2",
      style: "normal",
      weight: "900",
    },
  ],
});

export const POPPINS_THIN = localFont({
  src: [
    {
      path: "./Poppins-Thin.ttf",
      style: "normal",
      weight: "100",
    },
  ],
  display: "swap",
  variable: "--font-poppins-thin",
});

export const POPPINS_EXTRA_LIGHT = localFont({
  src: [
    {
      path: "./Poppins-ExtraLight.ttf",
      style: "normal",
      weight: "200",
    },
  ],
  display: "swap",
  variable: "--font-poppins-extralight",
});

export const POPPINS_LIGHT = localFont({
  src: [
    {
      path: "./Poppins-Light.ttf",
      style: "normal",
      weight: "300",
    },
  ],
  display: "swap",
  variable: "--font-poppins-light",
});

export const POPPINS_REGULAR = localFont({
  src: [
    {
      path: "./Poppins-Regular.ttf",
      style: "normal",
      weight: "400",
    },
  ],
  display: "swap",
  variable: "--font-poppins-regular",
});

export const POPPINS_MEDIUM = localFont({
  src: [
    {
      path: "./Poppins-Medium.ttf",
      style: "normal",
      weight: "500",
    },
  ],
  display: "swap",
  variable: "--font-poppins-medium",
});

export const POPPINS_SEMI_BOLD = localFont({
  src: [
    {
      path: "./Poppins-SemiBold.ttf",
      style: "normal",
      weight: "600",
    },
  ],
  display: "swap",
  variable: "--font-poppins-semibold",
});

export const POPPINS_BOLD = localFont({
  src: [
    {
      path: "./Poppins-Bold.ttf",
      style: "normal",
      weight: "700",
    },
  ],
  display: "swap",
  variable: "--font-poppins-bold",
});

export const POPPINS_EXTRA_BOLD = localFont({
  src: [
    {
      path: "./Poppins-ExtraBold.ttf",
      style: "normal",
      weight: "800",
    },
  ],
  display: "swap",
  variable: "--font-poppins-extrabold",
});

export const POPPINS_BLACK = localFont({
  src: [
    {
      path: "./Poppins-Black.ttf",
      style: "normal",
      weight: "900",
    },
  ],
  display: "swap",
  variable: "--font-poppins-black",
});
