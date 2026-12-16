import test from "node:test";
import assert from "node:assert/strict";
import handler, { toMarkdown, config } from "../netlify/edge-functions/markdown.ts";

const page = `<html><head><title>t</title></head><body><nav>menu</nav>
<main><h1>Episode</h1><p>Hello <a href="/x/">there</a></p><script>bad()</script><button>Play</button></main></body></html>`;
const ctx = (body, type, extra = {}) => ({
  next: async () => new Response(body, { headers: { "content-type": type, ...extra } }),
});
const req = (method = "GET") => new Request("https://example.com/ep/", { method, headers: { accept: "text/markdown" } });

test("toMarkdown keeps <main> and drops scripts, buttons and nav", () => {
  assert.equal(toMarkdown(page), "# Episode\n\nHello [there](/x/)\n");
});

test("transcript moves below the show notes; hidden bits are dropped", () => {
  const ep = `<main><details class="transcript" data-astro-cid-x><summary>Read the transcript</summary>
<p class="transcript-hint" hidden>Click a paragraph</p><p>Matty: hi</p></details>
<article class="show-notes"><p>Show notes</p></article></main>`;
  assert.equal(toMarkdown(ep), "Show notes\n\nRead the transcript\n\nMatty: hi\n");
});

test("HTML page comes back as markdown", async () => {
  const res = await handler(req(), ctx(page, "text/html; charset=utf-8", { link: '</llms.txt>; rel="describedby"' }));
  assert.match(res.headers.get("content-type"), /^text\/markdown/);
  assert.equal(res.headers.get("link"), '</llms.txt>; rel="describedby"');
  assert.equal(await res.text(), "# Episode\n\nHello [there](/x/)\n");
});

test("non-HTML (the feed) and non-GET pass through untouched", async () => {
  const feed = await handler(req(), ctx("<rss/>", "application/rss+xml"));
  assert.equal(await feed.text(), "<rss/>");
  const head = await handler(req("HEAD"), ctx(page, "text/html"));
  assert.match(head.headers.get("content-type"), /^text\/html/);
});

test("only invoked for Accept: text/markdown, so page views never hit it", () => {
  assert.deepEqual(config.header, { accept: "text/markdown" });
});
