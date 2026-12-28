import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("https://academy.vieirinha.test/", { headers: { accept: "text/html", host: "academy.vieirinha.test" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Vieirinha Academy landing experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /Vieirinha Academy/);
  assert.match(html, /Técnica que impressiona/);
  assert.match(html, /Começar minha evolução/);
  assert.match(html, /Vieirinha IA/);
  assert.match(html, /Comunidade/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("ships the brand and social assets", async () => {
  const [page, layout, avatar, logo, social] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    access(new URL("public/vieirinha-avatar.png", root)),
    access(new URL("public/nossa-casa-logo.jpg", root)),
    access(new URL("public/og.png", root)),
  ]);
  assert.match(page, /type View = "inicio"/);
  assert.match(page, /Assumir conversa/);
  assert.match(page, /Não encontrei essa resposta no conteúdo disponível/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /x-forwarded-host/);
  assert.equal(avatar, undefined);
  assert.equal(logo, undefined);
  assert.equal(social, undefined);
});
