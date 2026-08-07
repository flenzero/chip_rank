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
  assert.match(html, /本站数据整理与展示/);
  assert.match(html, /mailto:man@18181788\.xyz/);
  assert.match(html, /v0\.1/);
  assert.match(html, /更新日期 2026-08-07/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("keeps generated data and source images available", async () => {
  const data = await readFile(new URL("../app/chipData.ts", import.meta.url), "utf8");
  assert.match(data, /骁龙 8 Elite Gen5/);
  assert.match(data, /"CPU 组成": "8\(2\+6\)"/);
  assert.match(data, /"GPU": "Adreno 840"/);
  assert.match(data, /"i9-13900K\/KF"/);
  assert.match(data, /"大核\/小核睿频": "5\.8GHz \/ 4\.3GHz"/);
  assert.match(data, /"i9-14900K\/KF"/);
  assert.match(data, /"大核\/小核睿频": "6\.0GHz \/ 4\.4GHz"/);
  const gpuCurveBlock = data.slice(data.indexOf('"mobileGpuCurves"'), data.indexOf('"laptopGpuCurves"'));
  const gpuCurveModels = gpuCurveBlock.match(/"model": "/g) ?? [];
  assert.ok(gpuCurveModels.length >= 30, `expected >=30 mobile GPU efficiency curves, got ${gpuCurveModels.length}`);
  assert.match(gpuCurveBlock, /天玑 8400-MAX/);
  assert.match(gpuCurveBlock, /麒麟 9020/);
  assert.match(gpuCurveBlock, /Tensor G4/);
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

test("supports efficiency panes and interactive power curves", async () => {
  const source = await readFile(new URL("../app/ChipRankApp.tsx", import.meta.url), "utf8");
  assert.match(source, /function EfficiencyChart/);
  assert.match(source, /function CurveChart/);
  assert.match(source, /能效/);
  assert.match(source, /功耗图表/);
  assert.match(source, /separateEfficiencyIndex/);
  assert.match(source, /峰值/);
  assert.match(source, /最佳功耗点/);
  assert.match(source, /useState<LimitMode>\("50"\)/);
  assert.match(source, /curve-chart/);
  assert.match(source, /curve-legend/);
  assert.match(source, /curve-legend-row/);
  assert.match(source, /onToggleGroup/);
  assert.match(source, /showGpuLabel/);
  assert.match(source, /formatRelativePercent/);
  assert.match(source, /function BrandLegend/);
  assert.doesNotMatch(source, /leader-line/);
});

test("keeps completed SOCPK mobile efficiency curves", async () => {
  const data = await readFile(new URL("../app/chipData.ts", import.meta.url), "utf8");
  const cpuBlock = data.slice(data.indexOf('"mobileCpuCurves"'), data.indexOf('"mobileGpuCurves"'));
  const gpuBlock = data.slice(data.indexOf('"mobileGpuCurves"'), data.indexOf('"laptopGpuCurves"'));
  const laptopBlock = data.slice(data.indexOf('"laptopGpuCurves"'));
  const cpuModels = cpuBlock.match(/"model": "/g) ?? [];
  const gpuModels = gpuBlock.match(/"model": "/g) ?? [];
  const laptopModels = laptopBlock.match(/"model": "/g) ?? [];
  assert.ok(cpuModels.length >= 30, `expected >=30 CPU GB6 curves, got ${cpuModels.length}`);
  assert.ok(gpuModels.length >= 30, `expected >=30 GPU SNL curves, got ${gpuModels.length}`);
  assert.ok(laptopModels.length >= 36, `expected >=36 laptop GPU curves, got ${laptopModels.length}`);
  assert.match(cpuBlock, /天玑 8400-MAX/);
  assert.match(cpuBlock, /麒麟 9020/);
  assert.match(gpuBlock, /天玑 8400-MAX/);
  assert.match(gpuBlock, /Tensor G4/);
  assert.match(laptopBlock, /RTX 5050 Laptop/);
  assert.match(laptopBlock, /RTX 3080 Ti Laptop/);
  assert.match(laptopBlock, /RX 6600S/);
  assert.match(laptopBlock, /MX550/);
});
