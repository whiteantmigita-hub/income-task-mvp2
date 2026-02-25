import ja from "./ja";

export type TranslationKey = keyof typeof ja;

export function t(key: TranslationKey): string {
  return ja[key];
}
