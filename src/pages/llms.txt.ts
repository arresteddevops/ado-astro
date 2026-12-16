import type { APIContext } from "astro";
import { getEpisodesNewestFirst } from "../lib/episodes";
import { plainTextSnippet } from "../lib/markdown";
import { FEED_PATH } from "../consts";

// LLM-friendly site index per https://llmstxt.org (issue #174). Goes through
// getEpisodesNewestFirst like every other listing, so the go-live gate
// (ADR-0006) applies here too. The homepage's Link header points at this file.
export async function GET(context: APIContext) {
  const site = context.site ?? new URL("https://www.arresteddevops.com/");
  const url = (path: string) => new URL(path, site).toString();

  const episodes = (await getEpisodesNewestFirst()).map(({ id, data }) => {
    const summary = plainTextSnippet(data.description, 200);
    return `- [${data.title}](${url(`${id}/`)})${summary ? `: ${summary}` : ""}`;
  });

  const body = `# Arrested DevOps

> Arrested DevOps is the podcast that helps you achieve understanding, develop good practices, and operate your team and organization for maximum DevOps awesomeness.

## Show

- [About](${url("about/")})
- [Subscribe](${url("subscribe/")})
- [Podcast RSS feed](${url(FEED_PATH.slice(1))})

## Episodes

${episodes.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
