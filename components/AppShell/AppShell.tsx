"use client";

import { useEffect, type ReactNode } from "react";

import { LocaleProvider, useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/data/dictionary";

type AppShellProps = {
  children: ReactNode;
  initialLocale?: Locale;
};

const LocaleDocumentSync = ({
  children,
}: {
  children: ReactNode;
}): React.ReactElement => {
  const { dir, locale } = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale === "UR" ? "ur" : "en-GB";
    document.documentElement.dir = dir;
  }, [dir, locale]);

  return <>{children}</>;
};

export const AppShell = ({
  children,
  initialLocale = "EN",
}: AppShellProps): React.ReactElement => {
  return (
    <LocaleProvider initialLocale={initialLocale}>
      <LocaleDocumentSync>{children}</LocaleDocumentSync>
    </LocaleProvider>
  );
};
