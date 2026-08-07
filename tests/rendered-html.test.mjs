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
  assert.doesNotMatch(html, /完整表格/);
  assert.doesNotMatch(html, / 明细/);
  assert.equal(html.match(/数据来源/g)?.length, 1);
  assert.match(html, /aria-label="查看 .* 规格"/);
  assert.match(html, /数据来源/);
  assert.match(html, /硬核搞机宅/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("keeps generated data and source images available", async () => {
  const data = await readFile(new URL("../app/chipData.ts", import.meta.url), "utf8");
  assert.match(data, /骁龙 8 Elite Gen5/);
  assert.match(data, /"CPU 组成": "8\(2\+6\)"/);
  assert.match(data, /"GPU": "Adreno 840"/);
  assert.match(data, /RTX 5090D/);
  assert.match(data, /Arc B570/);
  assert.match(data, /i5-9400F/);
  assert.match(data, /CineBench R23 多核分/);
  assert.match(data, /3DMark Time Spy DX12 图形分/);
  assert.doesNotMatch(data, /"规格来源"/);

  const desktopCpuRows = data.match(/"unit": "CineBench R23 多核分"/g) ?? [];
  const desktopGpuRows = data.match(/"unit": "3DMark Time Spy DX12 图形分"/g) ?? [];
  assert.ok(desktopCpuRows.length >= 95);
  assert.ok(desktopGpuRows.length >= 90);

  await access(new URL("public/source-images/desktop-cpu.jpg", projectRoot));
  await access(new URL("public/source-images/desktop-gpu.jpg", projectRoot));
});

test("keeps supplemental specs for mobile and laptop rankings", async () => {
  const specs = await readFile(new URL("../app/specSupplements.ts", import.meta.url), "utf8");
  assert.match(specs, /"M4 \(4\+6\)"/);
  assert.match(specs, /Samsung Exynos 1080/);
  assert.match(specs, /Helio G99/);
  assert.match(specs, /RTX 5090 Laptop/);
  assert.match(specs, /10,496/);
  assert.doesNotMatch(specs, /来源/);
});

test("uses readable efficiency comparison instead of faux line curves", async () => {
  const source = await readFile(new URL("../app/ChipRankApp.tsx", import.meta.url), "utf8");
  assert.match(source, /function EfficiencyChart/);
  assert.match(source, /能效对比/);
  assert.match(source, /峰值/);
  assert.match(source, /最佳功耗点/);
  assert.doesNotMatch(source, /function CurveChart/);
  assert.doesNotMatch(source, /curve-chart/);
});
