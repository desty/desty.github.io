export const languages = { ko: "한국어", en: "English" } as const
export type Lang = keyof typeof languages
export const defaultLang: Lang = "ko"

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/")
  if (lang in languages) return lang as Lang
  return defaultLang
}

// GitHub Pages는 디렉터리 주소에 슬래시가 없으면 301로 이동시키므로 파일이 아닌 경로는 슬래시로 끝낸다
function withTrailingSlash(path: string): string {
  return path.endsWith("/") || /\.[a-z]+$/i.test(path) ? path : `${path}/`
}

export function localizedPath(lang: Lang, path: string): string {
  const stripped = withTrailingSlash(path.replace(/^\/(ko|en)\//, "/"))
  if (lang === defaultLang) return stripped
  return `/${lang}${stripped}`
}

export function filterByLang<T extends { id: string }>(
  entries: T[],
  lang: Lang
): T[] {
  const prefix = `${lang}/`
  return entries.filter((e) => e.id.startsWith(prefix))
}

export function stripLangFromSlug(id: string): string {
  return id.replace(/^(ko|en)\//, "")
}
