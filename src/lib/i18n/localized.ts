import type { L } from "@/types/content";
import type { Locale } from "./messages";

/** Picks the text for a language. Hinglish falls back to English when it is empty (see 08-language-english-hinglish.md). */
export const localized = (text: L, locale: Locale) => (locale === "hi-Latn" && text.hi.trim() ? text.hi : text.en);
export const localizedList = (list: { en: string[]; hi: string[] }, locale: Locale) => (locale === "hi-Latn" && list.hi.length ? list.hi : list.en);
