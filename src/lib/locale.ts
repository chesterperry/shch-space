export const locales = ["ru", "en"] as const
export type Locale = (typeof locales)[number]

export const root = (lang: Locale) => (lang === "ru" ? "/" : "/en/")

export const projectUrl = (lang: Locale, slug: string) =>
  `${root(lang)}projects/${slug}/`
