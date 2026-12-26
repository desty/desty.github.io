import { getCollection } from "astro:content"
import { getLangFromUrl, localizedPath, type Lang } from "@lib/i18n"

const COLLECTIONS = ["blog", "guides", "projects", "study", "legal"] as const

/** 현재 페이지의 다른 언어판 정보. 번역본이 없으면 exists가 false이고 href는 해당 섹션 목록을 가리킨다. */
export async function getTranslation(url: URL): Promise<{ lang: Lang; href: string; exists: boolean }> {
  const lang: Lang = getLangFromUrl(url) === "ko" ? "en" : "ko"
  const path = url.pathname.replace(/^\/en(?=\/|$)/, "") || "/"
  const [section, slug] = path.split("/").filter(Boolean)
  const collection = COLLECTIONS.find((name) => name === section)

  if (collection && slug) {
    const entries: { id: string }[] = await getCollection(collection)
    if (!entries.some((entry) => entry.id === `${lang}/${slug}`)) {
      return { lang, href: localizedPath(lang, `/${collection}`), exists: false }
    }
  }
  return { lang, href: localizedPath(lang, path), exists: true }
}
