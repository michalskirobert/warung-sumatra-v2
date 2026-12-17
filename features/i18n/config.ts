import type { I18nConfig } from "next-i18next";
import { supportedLanguages } from "./languages";

export const i18nConfig: I18nConfig = {
  supportedLngs: supportedLanguages,
  fallbackLng: "pl",
  defaultNS: "common",
  ns: ["common"],
  localeInPath: false,
  cookieName: "ws-language",
  persistCookie: false,
  i18nextOptions: { keySeparator: false, interpolation: { escapeValue: false } },
};
