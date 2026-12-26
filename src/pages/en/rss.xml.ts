import rss from "@astrojs/rss"
import { getCollection } from "astro:content"
import { SITE } from "@consts"
import { filterByLang, stripLangFromSlug } from "@lib/i18n"
import { stripMdLinks } from "@lib/utils"

type Context = {
  site: string
}

export async function GET(context: Context) {
	const posts = await getCollection("blog")
  const projects = await getCollection("projects")

  const items = [...filterByLang(posts, "en"), ...filterByLang(projects, "en")]

  items.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())

  return rss({
    title: SITE.TITLE,
    description: "Developer desty's blog on AI agents, LLMs, and developer tools, with source research, code analysis, and hands-on experiments.",
    site: context.site,
    items: items.map((item) => ({
      title: item.data.title,
      description: stripMdLinks(item.data.summary),
      pubDate: item.data.date,
      link: `/en/${item.collection}/${stripLangFromSlug(item.id)}/`,
    })),
  })
}
