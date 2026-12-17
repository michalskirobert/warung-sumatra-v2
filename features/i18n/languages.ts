export const languages = [
  { code: "pl", label: "PL" },
  { code: "en", label: "EN" },
  { code: "id", label: "ID" },
] as const;

export const supportedLanguages = languages.map(({ code }) => code);
