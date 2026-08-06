import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the ChipRank workspace", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>ChipRank 芯片性能与能效排行<\/title>/i);
  assert.match(html, /手机 CPU 性能/);
  assert.match(html, /手机 GPU 能效/);
  assert.match(html, /笔记本显卡能效/);
  assert.match(html, /台式机 GPU 性能/);
  assert.match(html, /数据来源/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("keeps generated data and source images available", async () => {
  const data = await readFile(new URL("../app/chipData.ts", import.meta.url), "utf8");
  assert.match(data, /骁龙 8 Elite Gen5/);
  assert.match(data, /RTX 5090D/);
  assert.match(data, /CineBench R23 多核分/);
  assert.match(data, /3DMark Time Spy DX12 图形分/);

  await access(new URL("public/source-images/desktop-cpu.jpg", projectRoot));
  await access(new URL("public/source-images/desktop-gpu.jpg", projectRoot));
});
