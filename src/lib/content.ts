import { getCollection, type CollectionEntry } from "astro:content"
import type { Locale } from "./locale"

export type SiteEntry = CollectionEntry<"site">

export const byOrder = (a: SiteEntry, b: SiteEntry) =>
  a.data.order - b.data.order

export const isPublished = (entry: SiteEntry) =>
  entry.data.status === "published"

export const publishedProjects = async (lang: Locale) =>
  (await getCollection("site"))
    .filter(
      entry =>
        isPublished(entry) &&
        entry.data.locale === lang &&
        entry.data.type === "project",
    )
    .sort(byOrder)

export const excerpt = (body: string | undefined, maxLength = 180) => {
  const plainText = (body || "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()

  if (plainText.length <= maxLength) return plainText

  const shortened = plainText.slice(0, maxLength + 1)
  const lastSpace = shortened.lastIndexOf(" ")
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength)}…`
}
