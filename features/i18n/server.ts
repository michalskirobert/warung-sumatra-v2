import { createServerI18next } from "next-i18next/server";
import { i18nConfig } from "./config";
import pl from "./messages/pl.json";
import en from "./messages/en.json";
import id from "./messages/id.json";

export const { getT, getResources } = createServerI18next({
  ...i18nConfig,
  resources: { pl: { common: pl }, en: { common: en }, id: { common: id } },
});
