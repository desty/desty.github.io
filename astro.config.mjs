import { existsSync, readFileSync } from "node:fs"
import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import solidJs from "@astrojs/solid-js"

const SITE_URL = "https://desty.github.io"

// 글의 updated(없으면 date)를 사이트맵 lastmod로 사용한다
function getLastmod(url) {
  const parts = new URL(url).pathname.split("/").filter(Boolean)
  const lang = parts[0] === "en" ? parts.shift() : "ko"
  const [collection, slug] = parts
  if (!collection || !slug) return undefined
  const base = `src/content/${collection}/${lang}/${slug}`
  const file = [`${base}/index.md`, `${base}/index.mdx`, `${base}.md`, `${base}.mdx`].find((path) => existsSync(path))
  if (!file) return undefined
  const frontmatter = readFileSync(file, "utf8").split(/^---$/m)[1] ?? ""
  const read = (key) => frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)`, "m"))?.[1].trim()
  const value = read("updated") ?? read("date")
  return value ? new Date(value).toISOString() : undefined
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [
    mdx(),
    sitemap({
      serialize: (item) => ({ ...item, lastmod: getLastmod(item.url) }),
      i18n: {
        defaultLocale: "ko",
        locales: { ko: "ko", en: "en" },
      },
    }),
    solidJs(),
  ],
  i18n: {
    defaultLocale: "ko",
    locales: ["ko", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
})