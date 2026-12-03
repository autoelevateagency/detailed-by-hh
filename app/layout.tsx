import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { AppShell } from "@/components/AppShell/AppShell";
import { getDictionary } from "@/data/dictionary";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "500", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const dictionary = getDictionary("EN");

export const metadata: Metadata = {
  title: dictionary.meta.title,
  description: dictionary.meta.description,
};

export default function RootLayout({
  children,
}: LayoutProps<"/">): React.ReactElement {
  return (
    <html
      lang="en-GB"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
