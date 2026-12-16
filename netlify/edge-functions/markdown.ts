// Markdown for Agents (follow-up to #174): when a client sends
// `Accept: text/markdown`, return the page's <main> as markdown instead of HTML.
// Runtime conversion, so every page is covered with no build changes. Same
// approach as mattstratton-web's edge function, except this one is gated on the
// Accept header in `config`, so ordinary page views never invoke it.
import type { Config, Context } from "@netlify/edge-functions";
import TurndownService from "turndown";

const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
td.remove(["script", "style", "svg", "nav", "button", "form"]);
// Things people don't see either: the JS-only transcript hint, decorative icons.
// addRule, not remove(): built-in rules (e.g. <p>) outrank remove() filters.
td.addRule("hidden", {
  filter: (node) => node.hasAttribute("hidden") || node.getAttribute("aria-hidden") === "true",
  replacement: () => "",
});

// Episode pages put the (long) transcript above the show notes. Move it to the
// end so an agent that truncates still gets the summary and links. One per page,
// never nested, so a lazy match is safe.
const TRANSCRIPT = /<details class="transcript"[\s\S]*?<\/details>/i;

export function toMarkdown(html: string): string {
  let main =
    html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;
  const transcript = main.match(TRANSCRIPT)?.[0];
  if (transcript) main = main.replace(transcript, "") + transcript;
  return td.turndown(main).trim() + "\n";
}

export default async (request: Request, context: Context) => {
  const res = await context.next();
  if (request.method !== "GET" || !(res.headers.get("content-type") ?? "").includes("text/html")) return res;
  // ponytail: the HTML variant carries no Vary: Accept (the function never sees
  // those requests), so a shared cache could hand an agent HTML. It still works;
  // add Vary site-wide in _headers if that ever matters.
  const headers: Record<string, string> = {
    "content-type": "text/markdown; charset=utf-8",
    vary: "Accept",
    "cache-control": "public, max-age=0, must-revalidate",
  };
  // Keep the homepage's agent-discovery Link header (public/_headers, #174).
  const link = res.headers.get("link");
  if (link) headers.link = link;
  return new Response(toMarkdown(await res.text()), { status: res.status, headers });
};

export const config: Config = {
  path: "/*",
  header: { accept: "text/markdown" },
};
