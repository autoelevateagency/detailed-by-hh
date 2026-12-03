import { en } from "./en";
import { ur } from "./ur";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale };

const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  UR: ur,
};

export const getDictionary = (locale: Locale = "EN"): Dictionary => {
  return dictionaries[locale];
};

export const defaultLocale: Locale = "EN";
