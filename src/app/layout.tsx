import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Tölgyfa Panzió | Balatonszemes",
  description:
    "Családias panzió a Balaton déli partján. Nyugalom, természet és vendégszeretet vár Önre Balatonszemesen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body className={`${dmSans.variable} ${cormorant.variable}`}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
