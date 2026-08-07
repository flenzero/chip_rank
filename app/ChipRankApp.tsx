"use client";

import { type KeyboardEvent, useMemo, useState } from "react";
import { brandColors, chipData, type CurveSeries, type RankingItem } from "./chipData";
import { laptopGpuSpecs, mobileSpecOverrides, type SpecRecord } from "./specSupplements";

type CategoryId =
  | "mobile-cpu-performance"
  | "mobile-cpu-efficiency"
  | "mobile-gpu-performance"
  | "mobile-gpu-efficiency"
  | "laptop-gpu-efficiency"
  | "desktop-cpu-performance"
  | "desktop-gpu-performance";

type Category = {
  id: CategoryId;
  label: string;
  eyebrow: string;
  unit: string;
  axisLabel?: string;
  items: readonly RankingItem[];
  curves?: readonly CurveSeries[];
  source: string;
  summary: string;
};

type LimitMode = "all" | "25" | "50" | "100" | "150" | "200";

const curveRows = (
  curves: readonly CurveSeries[],
  unit: string,
): RankingItem[] =>
  curves.map((curve) => ({
    brand: curve.brand,
    model: curve.model,
    score: curve.efficiency,
    unit,
    extra: curve.peak,
  }));

const categories: Category[] = [
  {
    id: "mobile-cpu-performance",
    label: "手机 CPU 性能",
    eyebrow: "移动端 CPU",
    unit: "综合性能指数",
    items: chipData.mobileCpuPerformance,
    source: "SOCPK 手机 CPU 性能榜",
    summary: "综合分越高，日常响应、单核峰值和多核负载的综合表现越强。",
  },
  {
    id: "mobile-cpu-efficiency",
    label: "手机 CPU 能效",
    eyebrow: "移动端 CPU",
    unit: "CPU 能效指数",
    axisLabel: "Geekbench 6 单核分 / 主板功耗 W",
    items: chipData.mobileCpuEfficiency,
    curves: chipData.mobileCpuCurves,
    source: "SOCPK 手机 CPU 能效榜与 Geekbench 6 功耗曲线",
    summary: "能效指数用于快速排序，曲线展示不同功耗点下的性能爬升。",
  },
  {
    id: "mobile-gpu-performance",
    label: "手机 GPU 性能",
    eyebrow: "移动端 GPU",
    unit: "综合图形指数",
    items: chipData.mobileGpuPerformance,
    source: "SOCPK 手机 GPU 性能榜",
    summary: "综合图形指数用于比较游戏、图形 API 和离屏负载的峰值能力。",
  },
  {
    id: "mobile-gpu-efficiency",
    label: "手机 GPU 能效",
    eyebrow: "移动端 GPU",
    unit: "平均分/W",
    axisLabel: "3DMark Steel Nomad Light 分数 / 主板功耗 W",
    items: curveRows(chipData.mobileGpuCurves, "平均分/W"),
    curves: chipData.mobileGpuCurves,
    source: "SOCPK 手机 GPU 功耗曲线，另参考 3DMark WLE 峰值与稳定度数据",
    summary: "由 SOCPK 曲线近似换算平均分/W，适合观察同一代旗舰在功耗墙前的斜率。",
  },
  {
    id: "laptop-gpu-efficiency",
    label: "笔记本显卡能效",
    eyebrow: "笔记本 GPU",
    unit: "平均分/W",
    axisLabel: "3DMark Time Spy 图形分 / GPU 功耗 W",
    items: curveRows(chipData.laptopGpuCurves, "平均分/W"),
    curves: chipData.laptopGpuCurves,
    source: "SOCPK 笔记本显卡功耗曲线",
    summary: "同一显卡在不同功耗释放下差异很大，曲线比单个 TDP 数字更有参考价值。",
  },
  {
    id: "desktop-cpu-performance",
    label: "台式机 CPU 性能",
    eyebrow: "桌面 CPU",
    unit: "CineBench R23 多核分",
    items: chipData.desktopCpu,
    source: "B 站 UP 主“硬核搞机宅”：台式CPU.jpg",
    summary: "以 CineBench R23 多核跑分为主，适合观察生产力多线程性能排行。",
  },
  {
    id: "desktop-gpu-performance",
    label: "台式机 GPU 性能",
    eyebrow: "桌面 GPU",
    unit: "3DMark Time Spy DX12 图形分",
    items: chipData.desktopGpu,
    source: "B 站 UP 主“硬核搞机宅”：台式GPU.jpg",
    summary: "以 Time Spy DX12 图形分为主，适合横向比较桌面独显游戏图形性能。",
  },
];

const sortOptions = [
  { value: "score", label: "分数" },
  { value: "brand", label: "厂家" },
  { value: "name", label: "型号" },
] as const;

const getColor = (brand: string) => brandColors[brand] ?? "#7f8a96";

const formatNumber = (value: number) =>
  value >= 1000 ? Math.round(value).toLocaleString("zh-CN") : value.toFixed(value % 1 === 0 ? 0 : 1);

const pending = "待核对";

const categoryLabelById: Record<CategoryId, string> = {
  "mobile-cpu-performance": "手机 CPU 性能",
  "mobile-cpu-efficiency": "手机 CPU 能效",
  "mobile-gpu-performance": "手机 GPU 性能",
  "mobile-gpu-efficiency": "手机 GPU 能效",
  "laptop-gpu-efficiency": "笔记本显卡能效",
  "desktop-cpu-performance": "台式机 CPU 性能",
  "desktop-gpu-performance": "台式机 GPU 性能",
};

export function ChipRankApp() {
  const [activeId, setActiveId] = useState<CategoryId>("mobile-cpu-performance");
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("全部");
  const [sortBy, setSortBy] = useState<(typeof sortOptions)[number]["value"]>("score");
  const [limitMode, setLimitMode] = useState<LimitMode>("all");
  const [selectedItem, setSelectedItem] = useState<RankingItem | null>(null);

  const activeCategory = categories.find((category) => category.id === activeId) ?? categories[0];

  const brands = useMemo(
    () => ["全部", ...Array.from(new Set(activeCategory.items.map((item) => item.brand))).sort()],
    [activeCategory],
  );

  const sortedItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const rows = activeCategory.items.filter((item) => {
      const matchesBrand = brand === "全部" || item.brand === brand;
      const haystack = `${item.brand} ${item.model}`.toLowerCase();
      return matchesBrand && (!normalizedQuery || haystack.includes(normalizedQuery));
    });

    const sorted = [...rows].sort((a, b) => {
      if (sortBy === "brand") return `${a.brand}${a.model}`.localeCompare(`${b.brand}${b.model}`, "zh-CN");
      if (sortBy === "name") return a.model.localeCompare(b.model, "zh-CN");
      return b.score - a.score;
    });
    return sorted;
  }, [activeCategory, brand, query, sortBy]);

  const displayLimit = limitMode === "all" ? sortedItems.length : Math.min(Number(limitMode), sortedItems.length);
  const visibleItems = sortedItems.slice(0, displayLimit);

  const filteredCurves = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return (activeCategory.curves ?? [])
      .filter((curve) => {
        const matchesBrand = brand === "全部" || curve.brand === brand;
        const haystack = `${curve.brand} ${curve.model}`.toLowerCase();
        return matchesBrand && (!normalizedQuery || haystack.includes(normalizedQuery));
      })
      .sort((a, b) => b.efficiency - a.efficiency);
  }, [activeCategory, brand, query]);

  const maxScore = Math.max(...visibleItems.map((item) => item.score), 1);
  const leader = activeCategory.items.reduce((best, item) => (item.score > best.score ? item : best), activeCategory.items[0]);
  const dataBrands = Array.from(new Set(activeCategory.items.map((item) => item.brand)));

  const selectCategory = (id: CategoryId) => {
    setActiveId(id);
    setBrand("全部");
    setQuery("");
    setSortBy("score");
    setLimitMode("all");
    setSelectedItem(null);
  };

  const selectCurve = (curve: CurveSeries) => {
    setSelectedItem({
      brand: curve.brand,
      model: curve.model,
      score: curve.efficiency,
      unit: activeCategory.unit,
      extra: curve.peak,
    });
  };

  const openRowFromKeyboard = (event: KeyboardEvent<HTMLTableRowElement>, item: RankingItem) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setSelectedItem(item);
  };

  return (
    <main className="rank-shell">
      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="kicker">ChipRank</p>
            <h1>芯片性能与能效排行</h1>
          </div>
          <div className="topbar-metrics" aria-label="当前数据概览">
            <span>{categories.length} 个榜单</span>
            <span>{activeCategory.items.length} 条记录</span>
            <span>显示 {visibleItems.length} 条</span>
            <span>{dataBrands.length} 个厂家</span>
          </div>
        </header>

        <nav className="category-tabs" aria-label="榜单类别">
          {categories.map((category) => (
            <button
              className={category.id === activeId ? "active" : ""}
              key={category.id}
              onClick={() => selectCategory(category.id)}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </nav>

        <section className="control-strip" aria-label="筛选与排序">
          <label>
            <span>搜索</span>
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="A19 Pro / RTX 5090 / 天玑"
              value={query}
            />
          </label>
          <label>
            <span>厂家</span>
            <select onChange={(event) => setBrand(event.target.value)} value={brands.includes(brand) ? brand : "全部"}>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>排序</span>
            <select onChange={(event) => setSortBy(event.target.value as typeof sortBy)} value={sortBy}>
              {sortOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>显示数量</span>
            <select onChange={(event) => setLimitMode(event.target.value as LimitMode)} value={limitMode}>
              <option value="all">全部</option>
              <option value="25">Top 25</option>
              <option value="50">Top 50</option>
              <option value="100">Top 100</option>
              <option value="150">Top 150</option>
              <option value="200">Top 200</option>
            </select>
          </label>
        </section>

        <section className="content-grid">
          <div className="rank-panel">
            <div className="section-heading">
              <div>
                <p>{activeCategory.eyebrow}</p>
                <h2>{activeCategory.label}</h2>
              </div>
              <span>{activeCategory.unit}</span>
            </div>

            <div className="leader-line">
              <strong>{leader.model}</strong>
              <span>{formatNumber(leader.score)}</span>
            </div>

            <div className="bar-list" aria-label={`${activeCategory.label}排行`}>
              {visibleItems.map((item, index) => {
                const width = `${Math.max((item.score / maxScore) * 100, 6)}%`;
                return (
                  <button className="bar-row" key={`${item.brand}-${item.model}-${index}`} onClick={() => setSelectedItem(item)} type="button">
                    <div className="rank-index">{index + 1}</div>
                    <div className="bar-copy">
                      <div className="bar-title">
                        <strong>{item.model}</strong>
                        <span style={{ color: getColor(item.brand) }}>{item.brand}</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ background: getColor(item.brand), width }}>
                          <span>{formatNumber(item.score)}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="side-panel">
            <div className="source-note">
              <p>当前榜单</p>
              <h3>{activeCategory.summary}</h3>
            </div>

            <div className="brand-legend" aria-label="厂家颜色">
              {dataBrands.map((item) => (
                <button
                  className={brand === item ? "selected" : ""}
                  key={item}
                  onClick={() => setBrand(brand === item ? "全部" : item)}
                  type="button"
                >
                  <span style={{ background: getColor(item) }} />
                  {item}
                </button>
              ))}
            </div>

            <table className="rank-table">
              <thead>
                <tr>
                  <th>型号</th>
                  <th>厂家</th>
                  <th>分数</th>
                </tr>
              </thead>
              <tbody>
                {visibleItems.slice(0, 12).map((item) => (
                  <tr
                    aria-label={`查看 ${item.model} 规格`}
                    key={`${activeCategory.id}-${item.brand}-${item.model}`}
                    onClick={() => setSelectedItem(item)}
                    onKeyDown={(event) => openRowFromKeyboard(event, item)}
                    role="button"
                    tabIndex={0}
                  >
                    <td>{item.model}</td>
                    <td>{item.brand}</td>
                    <td>{formatNumber(item.score)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </section>

        {activeCategory.curves ? (
          <section className="curve-section">
            <div className="section-heading">
              <div>
                <p>能效对比</p>
                <h2>{activeCategory.axisLabel}</h2>
              </div>
              <span>分/W 越高越好</span>
            </div>
            <EfficiencyChart curves={filteredCurves} onSelect={selectCurve} />
          </section>
        ) : null}

        <footer className="site-footer">
          <div>
            <p>数据来源</p>
            <span>
              SOCPK（socpk.com）公开榜单与功耗曲线；台式 CPU、台式 GPU 榜单来自 B 站 UP 主“硬核搞机宅”的
              台式CPU.jpg、台式GPU.jpg。手机 SoC 规格参考硬件性能排行榜（top.atechyun.com/soc，2026-08-05）、
              Apple、Samsung、MediaTek、Qualcomm 等公开规格资料；笔记本显卡规格参考 NVIDIA、AMD 与 Notebookcheck
              公开规格资料。能效数据由 SOCPK 图表坐标近似换算，规格资料卡中“待核对”表示当前来源未提供可稳定抽取字段。
            </span>
          </div>
          <div className="source-images">
            <a href="/source-images/desktop-cpu.jpg">台式CPU.jpg</a>
            <a href="/source-images/desktop-gpu.jpg">台式GPU.jpg</a>
          </div>
        </footer>
      </section>

      {selectedItem ? (
        <SpecDrawer
          category={activeCategory}
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      ) : null}
    </main>
  );
}

function EfficiencyChart({
  curves,
  onSelect,
}: {
  curves: readonly CurveSeries[];
  onSelect: (curve: CurveSeries) => void;
}) {
  if (!curves.length) {
    return <div className="efficiency-empty">暂无符合筛选的能效数据</div>;
  }

  const maxEfficiency = Math.max(...curves.map((curve) => curve.efficiency), 1);

  return (
    <div className="efficiency-chart" aria-label="能效对比排行">
      <div className="efficiency-head" aria-hidden="true">
        <span>排名 / 型号</span>
        <span>能效</span>
        <span>峰值</span>
        <span>最佳功耗点</span>
      </div>
      {curves.map((curve, index) => {
        const width = `${Math.max((curve.efficiency / maxEfficiency) * 100, 8)}%`;
        return (
          <button
            className="efficiency-row"
            key={`${curve.brand}-${curve.model}`}
            onClick={() => onSelect(curve)}
            type="button"
          >
            <span className="efficiency-chip">{index + 1}</span>
            <span className="efficiency-main">
              <span className="efficiency-title">
                <strong>{curve.model}</strong>
                <i style={{ color: getColor(curve.brand) }}>{curve.brand}</i>
              </span>
              <span className="efficiency-track">
                <span className="efficiency-fill" style={{ background: getColor(curve.brand), width }} />
              </span>
            </span>
            <span className="efficiency-value">
              <strong>{formatNumber(curve.efficiency)}</strong>
              <small>分/W</small>
            </span>
            <span className="efficiency-value">
              <strong>{formatNumber(curve.peak)}</strong>
              <small>分</small>
            </span>
            <span className="efficiency-value">
              <strong>{formatNumber(curve.sweetSpotPower)}</strong>
              <small>W</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SpecDrawer({
  category,
  item,
  onClose,
}: {
  category: Category;
  item: RankingItem;
  onClose: () => void;
}) {
  const fields = buildSpecFields(category, item);

  return (
    <div className="spec-backdrop" role="dialog" aria-modal="true" aria-label={`${item.model} 规格`}>
      <button className="spec-scrim" onClick={onClose} type="button" aria-label="关闭规格详情" />
      <section className="spec-drawer">
        <header>
          <div>
            <p style={{ color: getColor(item.brand) }}>{item.brand}</p>
            <h2>{item.model}</h2>
          </div>
          <button onClick={onClose} type="button">关闭</button>
        </header>
        <dl className="spec-grid">
          {fields.map((field) => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function buildSpecFields(category: Category, item: RankingItem) {
  const common = [
    { label: "上榜类别", value: categoryLabelById[category.id] },
    { label: "厂家", value: item.brand },
    { label: "型号", value: item.model },
    { label: "榜单分数", value: `${formatNumber(item.score)} ${item.unit}` },
  ];
  const structuredSpecs = buildStructuredSpecFields(category, item);

  if (category.id === "desktop-cpu-performance") {
    return [
      ...common,
      ...(structuredSpecs.length
        ? structuredSpecs
        : [
            { label: "平台类型", value: "台式机 CPU" },
            { label: "核心/线程", value: inferDesktopCpuCores(item) },
            { label: "接口", value: inferDesktopCpuSocket(item) },
            { label: "内存支持", value: inferDesktopCpuMemory(item) },
            { label: "功耗/缓存/发布日期", value: "见原图规格表" },
          ]),
    ];
  }

  if (category.id === "desktop-gpu-performance") {
    return [
      ...common,
      ...(structuredSpecs.length
        ? structuredSpecs
        : [
            { label: "平台类型", value: "台式机独立 GPU" },
            { label: "架构/核心代号", value: inferDesktopGpuArch(item) },
            { label: "显存/位宽/TDP", value: "见原图规格表" },
          ]),
    ];
  }

  if (category.id === "laptop-gpu-efficiency") {
    return [
      ...common,
      { label: "峰值图形分", value: item.extra ? formatNumber(item.extra) : pending },
      { label: "最佳能效功耗点", value: getLaptopSweetSpot(item) },
      ...(structuredSpecs.length
        ? structuredSpecs
        : [
            { label: "平台类型", value: "笔记本 GPU" },
            { label: "显存/核心规格", value: pending },
          ]),
    ];
  }

  return [
    ...common,
    { label: "平台类型", value: category.id.includes("gpu") ? "移动端 GPU/SoC 图形部分" : "移动端 SoC CPU 部分" },
    ...(structuredSpecs.length
      ? structuredSpecs
      : [
          { label: "产品族", value: inferMobileFamily(item) },
          { label: "核心/线程", value: pending },
          { label: "GPU / NPU / 制程", value: pending },
          { label: "规格补全状态", value: "当前来源仅稳定提供排行分数和能效曲线，详细硬件规格待接入可核验规格表。" },
        ]),
  ];
}

function buildStructuredSpecFields(category: Category, item: RankingItem) {
  const supplementalSpecs = getSupplementalSpecs(category, item);
  const specs: Record<string, string> = {
    ...(item.specs ?? {}),
    ...(supplementalSpecs ?? {}),
  };

  return Object.entries(specs)
    .filter(([label, value]) => value && !label.includes("来源"))
    .map(([label, value]) => ({ label, value }));
}

function getSupplementalSpecs(category: Category, item: RankingItem): SpecRecord | undefined {
  if (category.id === "laptop-gpu-efficiency") return laptopGpuSpecs[item.model];
  if (category.id.startsWith("mobile")) return getMobileSpecs(item.model);
  return undefined;
}

function getMobileSpecs(model: string): SpecRecord | undefined {
  const rankedSpec = [
    ...chipData.mobileCpuPerformance,
    ...chipData.mobileCpuEfficiency,
    ...chipData.mobileGpuPerformance,
  ].find((item) => item.model === model)?.specs;
  const override = mobileSpecOverrides[model];

  if (!rankedSpec && !override) return undefined;
  return {
    ...(rankedSpec ?? {}),
    ...(override ?? {}),
  };
}

function getLaptopSweetSpot(item: RankingItem) {
  const curve = chipData.laptopGpuCurves.find((series) => series.model === item.model);
  return curve ? `${formatNumber(curve.sweetSpotPower)}W` : pending;
}

function inferDesktopCpuCores(item: RankingItem) {
  const name = item.model.toLowerCase();
  if (item.brand === "AMD") {
    if (/9950|7950|5950/.test(name)) return "16 核 32 线程";
    if (/9900|7900|5900/.test(name)) return "12 核 24 线程";
    if (/9850|9800|9700|7800|7700|5800|5700|3700/.test(name)) return "8 核 16 线程";
    if (/9600|9500|7600|7500|5600|5500|3600/.test(name)) return "6 核 12 线程";
    if (/3300/.test(name)) return "4 核 8 线程";
  }
  if (/14900|13900/.test(name)) return "24 核 32 线程";
  if (/14700|13700/.test(name)) return "20 核 28 线程 / 16 核 24 线程（按具体型号核对）";
  if (/12700/.test(name)) return "12 核 20 线程";
  if (/14600|13600/.test(name)) return "14 核 20 线程";
  if (/14400|13400|12600/.test(name)) return "10 核 16 线程";
  if (/12400|10400/.test(name)) return "6 核 12 线程";
  if (/12100|13100/.test(name)) return "4 核 8 线程";
  return pending;
}

function inferDesktopCpuSocket(item: RankingItem) {
  const name = item.model.toLowerCase();
  if (item.brand === "AMD") {
    if (/r[3579]\s*(9|7)/i.test(item.model) || /9950|9900|9850|9800|9700|9600|9500|7950|7900|7800|7700|7600|7500/.test(name)) return "AM5";
    return "AM4";
  }
  if (/ultra/.test(name)) return "LGA 1851";
  if (/1[234]900|1[234]700|1[234]600|1[234]400|1[234]100/.test(name)) return "LGA 1700";
  return pending;
}

function inferDesktopCpuMemory(item: RankingItem) {
  const socket = inferDesktopCpuSocket(item);
  if (socket === "AM5" || socket === "LGA 1851") return "DDR5";
  if (socket === "AM4") return "DDR4";
  if (socket === "LGA 1700") return "DDR4 / DDR5";
  return pending;
}

function inferDesktopGpuArch(item: RankingItem) {
  const model = item.model.toUpperCase();
  if (item.brand === "NVIDIA") {
    if (/RTX 50/.test(model)) return "Blackwell / GB 系列";
    if (/RTX 40/.test(model)) return "Ada Lovelace / AD 系列";
    if (/RTX 30/.test(model)) return "Ampere / GA 系列";
    if (/RTX 20|GTX 16/.test(model)) return "Turing / TU 系列";
    if (/GTX 10/.test(model)) return "Pascal / GP 系列";
  }
  if (item.brand === "AMD") {
    if (/RX 9/.test(model)) return "RDNA 4 / NAVI-4x";
    if (/RX 7/.test(model)) return "RDNA 3 / NAVI-3x";
    if (/RX 6/.test(model)) return "RDNA 2 / NAVI-2x";
    if (/RX 5/.test(model)) return "RDNA / NAVI-1x 或 Polaris，按具体型号核对";
  }
  if (item.brand === "Intel") {
    if (/ARC B/.test(model)) return "Battlemage / BMG";
    if (/ARC A/.test(model)) return "Alchemist / ACM";
  }
  return pending;
}

function inferMobileFamily(item: RankingItem) {
  if (item.brand === "苹果") return item.model.startsWith("M") ? "Apple M 系列" : "Apple A 系列";
  if (item.brand === "高通") return "Snapdragon";
  if (item.brand === "联发科") return item.model.includes("曦力") ? "Helio" : "Dimensity";
  if (item.brand === "华为") return "Kirin";
  if (item.brand === "三星") return "Exynos";
  if (item.brand === "谷歌") return "Tensor";
  if (item.brand === "小米") return "XRing";
  if (item.brand === "紫光") return "Unisoc";
  return item.brand;
}
