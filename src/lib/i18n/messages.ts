import en from "@/messages/en.json";
import hiLatn from "@/messages/hi-Latn.json";

export const locales = ["en", "hi-Latn"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

type Paths<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Paths<T[K], `${P}${K}.`>;
}[keyof T & string];

export type MessageKey = Paths<typeof en>;
export type MessageValues = Record<string, string | number>;

function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
  return Object.entries(obj).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") acc[path] = value;
    else Object.assign(acc, flatten(value as Record<string, unknown>, path));
    return acc;
  }, {});
}

const dictionaries: Record<Locale, Record<string, string>> = {
  en: flatten(en),
  "hi-Latn": flatten(hiLatn),
};

/** Looks up a message. Falls back to English, then to the key itself (and warns in development). */
export function translate(locale: Locale, key: MessageKey, values?: MessageValues): string {
  const template = dictionaries[locale][key] ?? dictionaries.en[key];
  if (template === undefined) {
    if (process.env.NODE_ENV !== "production") console.warn(`Missing message: ${key}`);
    return key;
  }
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? `{${name}}`));
}
