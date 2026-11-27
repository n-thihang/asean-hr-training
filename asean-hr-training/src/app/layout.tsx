import type { Metadata } from "next";
import "../styles/globals.scss";
import { openGraphImage } from "@constants/*";
import RecoidProvider from "@/providers/recoil/RecoilProvider";
import MainLayout from "@/layouts/Main";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | Foundation-NextJS",
  description: "Home | Foundation-NextJS page description",
  icons: [
    {
      url: "/favicon.svg",
      type: "icon",
    },
  ],
  openGraph: {
    ...openGraphImage,
    title: "ASEAN.Pasona | Foundation-NextJS",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body>
        <ThemeProvider attribute='class'>
          <RecoidProvider>
            <MainLayout>{children}</MainLayout>
          </RecoidProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
