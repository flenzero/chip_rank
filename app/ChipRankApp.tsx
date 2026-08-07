"use client";

import { type KeyboardEvent, type MouseEvent, useEffect, useMemo, useState } from "react";
import { brandColors, chipData, type CurveSeries, type RankingItem } from "./chipData";
import { laptopGpuSpecs, mobileSpecOverrides, type SpecRecord } from "./specSupplements";

type EfficiencyPane = "index" | "power" | "chart";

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
  /** When true, ranking items differ from curve-derived 分/W and need a separate 能效 tab. */
  separateEfficiencyIndex?: boolean;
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
    id: "desktop-cpu-performance",
    label: "台式机 CPU 性能",
    eyebrow: "桌面 CPU",
    unit: "CineBench R23 多核分",
    items: chipData.desktopCpu,
    source: "B 站 UP 主“硬核搞机宅”：台式CPU.jpg",
    summary:
      "以 CineBench R23 多核跑分为主，适合观察生产力多线程性能排行。本期已修正 i9-13900K 大核睿频为 5.8GHz、i9-14900K 大核睿频为 6.0GHz。",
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
    axisLabel: "Geekbench 6 多核分 / 主板功耗 W",
    items: chipData.mobileCpuEfficiency,
    curves: chipData.mobileCpuCurves,
    separateEfficiencyIndex: true,
    source: "SOCPK 手机 CPU 能效榜与 Geekbench 6 功耗曲线（socpk.com/cpucurve/gb6）",
    summary: "能效指数用于快速排序；功耗与功耗图表来自 GB6 多核功耗曲线。",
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
    source: "SOCPK 手机 GPU 能效曲线（socpk.com/gpucurve）",
    summary: "能效与功耗图表同源，均来自 SNL 功耗曲线近似换算。",
  },
  {
    id: "laptop-gpu-efficiency",
    label: "笔记本显卡能效",
    eyebrow: "笔记本 GPU",
    unit: "平均分/W",
    axisLabel: "3DMark Time Spy 图形分 / GPU 功耗 W",
    items: curveRows(chipData.laptopGpuCurves, "平均分/W"),
    curves: chipData.laptopGpuCurves,
    source: "SOCPK 笔记本显卡功耗曲线（socpk.com/laptopgpucurve）",
    summary: "能效与功耗图表同源，同一显卡在不同功耗释放下差异很大；部分旧型号在来源站仅有单点数据。",
  },
];

const sortOptions = [
  { value: "score", label: "分数" },
  { value: "brand", label: "厂家" },
  { value: "name", label: "型号" },
] as const;

const limitOptions: { value: LimitMode; label: string }[] = [
  { value: "25", label: "Top 25" },
  { value: "50", label: "Top 50" },
  { value: "100", label: "Top 100" },
  { value: "150", label: "Top 150" },
  { value: "200", label: "Top 200" },
  { value: "all", label: "全部" },
];

const curvePalette = [
  "#2f7f6f",
  "#ee6b2f",
  "#f0a22e",
  "#7aa7d9",
  "#d94747",
  "#4bb7df",
  "#68b84f",
  "#9b5bb5",
  "#d95c37",
  "#51a7d9",
  "#ff7a2f",
  "#6c86c8",
  "#c83d4a",
  "#4c83d9",
  "#8a9a4a",
  "#b86b8a",
];

const getColor = (brand: string) => brandColors[brand] ?? "#7f8a96";

const curveKey = (curve: Pick<CurveSeries, "brand" | "model">) => `${curve.brand}::${curve.model}`;

const getCurveColor = (curve: CurveSeries, index: number) =>
  curvePalette[index % curvePalette.length] ?? getColor(curve.brand);

const formatNumber = (value: number) =>
  value >= 1000 ? Math.round(value).toLocaleString("zh-CN") : value.toFixed(value % 1 === 0 ? 0 : 1);

const formatRelativePercent = (score: number, base: number) => {
  if (!base) return "(—)";
  const percent = (score / base) * 100;
  const rounded = Math.round(percent * 10) / 10;
  const text = Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1);
  return `(${text}%)`;
};

const applyLimit = <T,>(rows: readonly T[], limitMode: LimitMode) => {
  if (limitMode === "all") return [...rows];
  return rows.slice(0, Math.min(Number(limitMode), rows.length));
};

const getEfficiencyPanes = (category: Category): { id: EfficiencyPane; label: string }[] => {
  if (!category.curves?.length) return [];
  if (category.separateEfficiencyIndex) {
    return [
      { id: "index", label: "能效" },
      { id: "power", label: "功耗" },
      { id: "chart", label: "功耗图表" },
    ];
  }
  return [
    { id: "power", label: "能效" },
    { id: "chart", label: "功耗图表" },
  ];
};

const defaultEfficiencyPane = (category: Category): EfficiencyPane =>
  category.separateEfficiencyIndex ? "index" : "power";

const pending = "待核对";

const brandLegendOrder = ["苹果", "高通", "联发科", "小米", "华为", "三星", "谷歌", "紫光", "NVIDIA", "AMD", "Intel"];

const sortBrands = (brands: string[]) =>
  [...brands].sort((a, b) => {
    const ai = brandLegendOrder.indexOf(a);
    const bi = brandLegendOrder.indexOf(b);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return a.localeCompare(b, "zh-CN");
  });

const getCurveGpuLabel = (model: string) => {
  const gpu = getMobileSpecs(model)?.GPU?.trim();
  if (!gpu || gpu === "-" || gpu === pending) return undefined;
  return gpu;
};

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
  const [activeId, setActiveId] = useState<CategoryId>("desktop-cpu-performance");
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("全部");
  const [sortBy, setSortBy] = useState<(typeof sortOptions)[number]["value"]>("score");
  const [limitMode, setLimitMode] = useState<LimitMode>("50");
  const [efficiencyPane, setEfficiencyPane] = useState<EfficiencyPane>("index");
  const [visibleCurveKeys, setVisibleCurveKeys] = useState<Set<string>>(() => new Set());
  const [selectedItem, setSelectedItem] = useState<RankingItem | null>(null);

  const activeCategory = categories.find((category) => category.id === activeId) ?? categories[0];
  const efficiencyPanes = useMemo(() => getEfficiencyPanes(activeCategory), [activeCategory]);
  const isEfficiencyWorkspace = efficiencyPanes.length > 0;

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

  const visibleItems = applyLimit(sortedItems, limitMode);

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

  const visibleCurves = useMemo(() => applyLimit(filteredCurves, limitMode), [filteredCurves, limitMode]);

  useEffect(() => {
    setVisibleCurveKeys(new Set(visibleCurves.map((curve) => curveKey(curve))));
  }, [visibleCurves]);

  useEffect(() => {
    if (!efficiencyPanes.some((pane) => pane.id === efficiencyPane)) {
      setEfficiencyPane(defaultEfficiencyPane(activeCategory));
    }
  }, [activeCategory, efficiencyPane, efficiencyPanes]);

  const rankingItems =
    isEfficiencyWorkspace && efficiencyPane !== "index"
      ? visibleCurves.map((curve) => ({
          brand: curve.brand,
          model: curve.model,
          score: curve.efficiency,
          unit: "平均分/W",
          extra: curve.peak,
        }))
      : visibleItems;

  const maxScore = Math.max(...rankingItems.map((item) => item.score), 1);
  const dataBrands = Array.from(new Set(activeCategory.items.map((item) => item.brand)));
  const displayCount =
    isEfficiencyWorkspace && efficiencyPane !== "index" ? visibleCurves.length : visibleItems.length;
  const totalCount =
    isEfficiencyWorkspace && efficiencyPane !== "index"
      ? filteredCurves.length
      : sortedItems.length;

  const selectCategory = (id: CategoryId) => {
    const next = categories.find((category) => category.id === id) ?? categories[0];
    setActiveId(id);
    setBrand("全部");
    setQuery("");
    setSortBy("score");
    setLimitMode("50");
    setEfficiencyPane(defaultEfficiencyPane(next));
    setSelectedItem(null);
  };

  const toggleCurveVisibility = (key: string) => {
    setVisibleCurveKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const setCurveGroupVisibility = (keys: readonly string[], visible: boolean) => {
    setVisibleCurveKeys((current) => {
      const next = new Set(current);
      for (const key of keys) {
        if (visible) next.add(key);
        else next.delete(key);
      }
      return next;
    });
  };

  const selectCurve = (curve: CurveSeries) => {
    setSelectedItem({
      brand: curve.brand,
      model: curve.model,
      score: curve.efficiency,
      unit: "平均分/W",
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
            <span>{totalCount} 条记录</span>
            <span>显示 {displayCount} 条</span>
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
            <span>显示数量</span>
            <select onChange={(event) => setLimitMode(event.target.value as LimitMode)} value={limitMode}>
              {limitOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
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
        </section>

        {isEfficiencyWorkspace ? (
          <section className="efficiency-workspace">
            <div className="section-heading">
              <div>
                <p>{activeCategory.eyebrow}</p>
                <h2>{activeCategory.label}</h2>
              </div>
              <span>
                {efficiencyPane === "chart"
                  ? activeCategory.axisLabel
                  : efficiencyPane === "power"
                    ? "平均分/W"
                    : activeCategory.unit}
              </span>
            </div>

            <div className="source-note efficiency-summary">
              <p>当前榜单</p>
              <h3>{activeCategory.summary}</h3>
            </div>

            <div className="curve-tabs" role="tablist" aria-label="能效视图切换">
              {efficiencyPanes.map((pane) => (
                <button
                  aria-selected={efficiencyPane === pane.id}
                  className={efficiencyPane === pane.id ? "active" : ""}
                  key={pane.id}
                  onClick={() => setEfficiencyPane(pane.id)}
                  role="tab"
                  type="button"
                >
                  {pane.label}
                </button>
              ))}
            </div>

            {efficiencyPane !== "chart" ? (
              <BrandLegend brands={dataBrands} selected={brand} onSelect={setBrand} />
            ) : null}

            {efficiencyPane === "chart" ? (
              <CurveChart
                curves={visibleCurves}
                onSelect={selectCurve}
                onToggle={toggleCurveVisibility}
                onToggleGroup={setCurveGroupVisibility}
                onShowAll={() => setVisibleCurveKeys(new Set(visibleCurves.map((curve) => curveKey(curve))))}
                onHideAll={() => setVisibleCurveKeys(new Set())}
                showGpuLabel={activeCategory.id === "mobile-gpu-efficiency"}
                visibleKeys={visibleCurveKeys}
              />
            ) : efficiencyPane === "power" ? (
              <EfficiencyChart curves={visibleCurves} onSelect={selectCurve} />
            ) : (
              <RankingBars
                items={rankingItems}
                maxScore={maxScore}
                onSelect={setSelectedItem}
              />
            )}
          </section>
        ) : (
          <section className="content-grid">
            <div className="rank-panel">
              <div className="section-heading">
                <div>
                  <p>{activeCategory.eyebrow}</p>
                  <h2>{activeCategory.label}</h2>
                </div>
                <span>{activeCategory.unit}</span>
              </div>

              <RankingBars items={rankingItems} maxScore={maxScore} onSelect={setSelectedItem} />
            </div>

            <aside className="side-panel">
              <div className="source-note">
                <p>当前榜单</p>
                <h3>{activeCategory.summary}</h3>
              </div>

              <BrandLegend brands={dataBrands} selected={brand} onSelect={setBrand} />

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
                      <td>
                        {formatNumber(item.score)}
                        <small className="score-percent"> {formatRelativePercent(item.score, maxScore)}</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </aside>
          </section>
        )}

        <footer className="site-footer">
          <div>
            <p>数据来源</p>
            <span>
              SOCPK（socpk.com）公开榜单与功耗曲线；台式 CPU、台式 GPU 榜单来自 B 站 UP 主“硬核搞机宅”的
              台式CPU.jpg、台式GPU.jpg。手机 SoC 规格参考硬件性能排行榜（top.atechyun.com/soc，2026-08-05）、
              Apple、Samsung、MediaTek、Qualcomm 等公开规格资料；笔记本显卡规格参考 NVIDIA、AMD 与 Notebookcheck
              公开规格资料。能效数据由 SOCPK 图表坐标近似换算，规格资料卡中“待核对”表示当前来源未提供可稳定抽取字段。
            </span>
            <p className="team-credit">
              本站数据整理与展示：
              <a href="mailto:man@18181788.xyz">man@18181788.xyz</a>
            </p>
            <p className="site-version">v0.1 · 更新日期 2026-08-07</p>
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

function RankingBars({
  items,
  maxScore,
  onSelect,
}: {
  items: readonly RankingItem[];
  maxScore: number;
  onSelect: (item: RankingItem) => void;
}) {
  if (!items.length) {
    return <div className="efficiency-empty">暂无符合筛选的排行数据</div>;
  }

  return (
    <div className="bar-list" aria-label="排行榜">
      {items.map((item, index) => {
        const width = `${Math.max((item.score / maxScore) * 100, 6)}%`;
        return (
          <button
            className="bar-row"
            key={`${item.brand}-${item.model}-${index}`}
            onClick={() => onSelect(item)}
            type="button"
          >
            <div className="rank-index">{index + 1}</div>
            <div className="bar-copy">
              <div className="bar-title">
                <strong>{item.model}</strong>
                <span style={{ color: getColor(item.brand) }}>{item.brand}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ background: getColor(item.brand), width }}>
                  <span>
                    {formatNumber(item.score)}
                    <small> {formatRelativePercent(item.score, maxScore)}</small>
                  </span>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function BrandLegend({
  brands,
  selected,
  onSelect,
}: {
  brands: readonly string[];
  selected: string;
  onSelect: (brand: string) => void;
}) {
  return (
    <div className="brand-legend" aria-label="厂家颜色">
      {brands.map((item) => (
        <button
          className={selected === item ? "selected" : ""}
          key={item}
          onClick={() => onSelect(selected === item ? "全部" : item)}
          type="button"
        >
          <span style={{ background: getColor(item) }} />
          {item}
        </button>
      ))}
    </div>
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
  const leaderPeak = curves[0]?.peak || 1;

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
            key={curveKey(curve)}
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
              <small>
                分 <span className="score-percent">{formatRelativePercent(curve.peak, leaderPeak)}</span>
              </small>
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

function CurveChart({
  curves,
  visibleKeys,
  onToggle,
  onToggleGroup,
  onShowAll,
  onHideAll,
  onSelect,
  showGpuLabel = false,
}: {
  curves: readonly CurveSeries[];
  visibleKeys: ReadonlySet<string>;
  onToggle: (key: string) => void;
  onToggleGroup: (keys: readonly string[], visible: boolean) => void;
  onShowAll: () => void;
  onHideAll: () => void;
  onSelect: (curve: CurveSeries) => void;
  showGpuLabel?: boolean;
}) {
  const [hover, setHover] = useState<{
    key: string;
    model: string;
    brand: string;
    x: number;
    y: number;
    svgX: number;
    svgY: number;
  } | null>(null);

  const brandGroups = useMemo(() => {
    const grouped = new Map<string, CurveSeries[]>();
    for (const curve of curves) {
      const rows = grouped.get(curve.brand) ?? [];
      rows.push(curve);
      grouped.set(curve.brand, rows);
    }
    return sortBrands([...grouped.keys()]).map((brand) => ({
      brand,
      curves: [...(grouped.get(brand) ?? [])].sort((a, b) => b.efficiency - a.efficiency),
    }));
  }, [curves]);

  if (!curves.length) {
    return <div className="efficiency-empty">暂无符合筛选的功耗曲线</div>;
  }

  const width = 920;
  const height = 420;
  const padding = { top: 28, right: 28, bottom: 48, left: 62 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const activeCurves = curves.filter((curve) => visibleKeys.has(curveKey(curve)));
  const allPoints = (activeCurves.length ? activeCurves : curves).flatMap((curve) => curve.points);
  const xMax = Math.max(...allPoints.map((point) => point.x), 1);
  const yMax = Math.max(...allPoints.map((point) => point.y), 1);
  const xTicks = niceTicks(0, xMax, 6);
  const yTicks = niceTicks(0, yMax, 5);
  const domainX = xTicks[xTicks.length - 1] || xMax;
  const domainY = yTicks[yTicks.length - 1] || yMax;

  const scaleX = (value: number) => padding.left + (value / domainX) * plotWidth;
  const scaleY = (value: number) => padding.top + plotHeight - (value / domainY) * plotHeight;

  const colorByKey = new Map(curves.map((curve, index) => [curveKey(curve), getCurveColor(curve, index)]));
  const indexByKey = new Map(curves.map((curve, index) => [curveKey(curve), index]));

  const handleMove = (event: MouseEvent<SVGSVGElement>) => {
    if (!activeCurves.length) {
      setHover(null);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = ((event.clientX - rect.left) / rect.width) * width;
    const localY = ((event.clientY - rect.top) / rect.height) * height;
    const power = ((localX - padding.left) / plotWidth) * domainX;

    let best:
      | {
          key: string;
          model: string;
          brand: string;
          x: number;
          y: number;
          svgX: number;
          svgY: number;
          score: number;
        }
      | null = null;

    for (const curve of activeCurves) {
      if (!curve.points.length) continue;
      let nearest = curve.points[0];
      let nearestDist = Math.abs(nearest.x - power);
      for (const point of curve.points) {
        const dist = Math.abs(point.x - power);
        if (dist < nearestDist) {
          nearest = point;
          nearestDist = dist;
        }
      }
      const svgX = scaleX(nearest.x);
      const svgY = scaleY(nearest.y);
      const score = Math.hypot(svgX - localX, svgY - localY);
      if (!best || score < best.score) {
        best = {
          key: curveKey(curve),
          model: curve.model,
          brand: curve.brand,
          x: nearest.x,
          y: nearest.y,
          svgX,
          svgY,
          score,
        };
      }
    }

    if (!best || best.score > 48) {
      setHover(null);
      return;
    }
    setHover({
      key: best.key,
      model: best.model,
      brand: best.brand,
      x: best.x,
      y: best.y,
      svgX: best.svgX,
      svgY: best.svgY,
    });
  };

  return (
    <div className="curve-board">
      <div className="curve-toolbar">
        <p>按品牌分行；点品牌名开关整组，点芯片开关单条。一行滑不动时左右滑动，品牌名固定。</p>
        <div className="curve-toolbar-actions">
          <button onClick={onShowAll} type="button">
            全选
          </button>
          <button onClick={onHideAll} type="button">
            清空
          </button>
        </div>
      </div>

      <div className="curve-stage">
        <svg
          aria-label="功耗与性能曲线"
          className="curve-chart"
          onMouseLeave={() => setHover(null)}
          onMouseMove={handleMove}
          role="img"
          viewBox={`0 0 ${width} ${height}`}
        >
          <rect className="curve-plot-bg" height={plotHeight} width={plotWidth} x={padding.left} y={padding.top} />
          {yTicks.map((tick) => (
            <g key={`y-${tick}`}>
              <line
                className="curve-grid"
                x1={padding.left}
                x2={width - padding.right}
                y1={scaleY(tick)}
                y2={scaleY(tick)}
              />
              <text className="curve-tick" textAnchor="end" x={padding.left - 10} y={scaleY(tick) + 4}>
                {formatNumber(tick)}
              </text>
            </g>
          ))}
          {xTicks.map((tick) => (
            <g key={`x-${tick}`}>
              <line
                className="curve-grid"
                x1={scaleX(tick)}
                x2={scaleX(tick)}
                y1={padding.top}
                y2={height - padding.bottom}
              />
              <text className="curve-tick" textAnchor="middle" x={scaleX(tick)} y={height - padding.bottom + 22}>
                {formatNumber(tick)}
              </text>
            </g>
          ))}
          <text className="curve-axis-label" textAnchor="middle" x={padding.left + plotWidth / 2} y={height - 8}>
            功耗 (W)
          </text>
          <text
            className="curve-axis-label"
            textAnchor="middle"
            transform={`translate(16 ${padding.top + plotHeight / 2}) rotate(-90)`}
          >
            性能分
          </text>

          {curves.map((curve, index) => {
            const key = curveKey(curve);
            if (!visibleKeys.has(key) || !curve.points.length) return null;
            const color = colorByKey.get(key) ?? getCurveColor(curve, index);
            const muted = hover && hover.key !== key;
            const opacity = muted ? 0.18 : 0.95;
            if (curve.points.length === 1) {
              const point = curve.points[0];
              return (
                <circle
                  cx={scaleX(point.x)}
                  cy={scaleY(point.y)}
                  fill={color}
                  fillOpacity={opacity}
                  key={key}
                  onClick={() => onSelect(curve)}
                  r={hover?.key === key ? 5.5 : 4.5}
                  style={{ cursor: "pointer" }}
                />
              );
            }
            const d = curve.points
              .map((point, pointIndex) => `${pointIndex === 0 ? "M" : "L"} ${scaleX(point.x)} ${scaleY(point.y)}`)
              .join(" ");
            return (
              <g key={key}>
                <path
                  d={d}
                  fill="none"
                  onClick={() => onSelect(curve)}
                  stroke={color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity={opacity}
                  strokeWidth={hover?.key === key ? 3.2 : 2.2}
                  style={{ cursor: "pointer" }}
                />
                {curve.points.length <= 6
                  ? curve.points.map((point) => (
                      <circle
                        cx={scaleX(point.x)}
                        cy={scaleY(point.y)}
                        fill={color}
                        fillOpacity={opacity}
                        key={`${key}-${point.x}-${point.y}`}
                        r="3.2"
                      />
                    ))
                  : null}
              </g>
            );
          })}

          {hover ? (
            <g>
              <circle cx={hover.svgX} cy={hover.svgY} fill={colorByKey.get(hover.key) ?? "#2f7f6f"} r="5" />
              <foreignObject
                height="72"
                width="190"
                x={Math.min(hover.svgX + 12, width - padding.right - 190)}
                y={Math.max(hover.svgY - 64, padding.top)}
              >
                <div className="curve-tooltip">
                  <strong>{hover.model}</strong>
                  <span>
                    {formatNumber(hover.x)} W · {formatNumber(hover.y)} 分
                  </span>
                </div>
              </foreignObject>
            </g>
          ) : null}
        </svg>

        {!activeCurves.length ? <div className="curve-empty-overlay">请在下方图例中勾选要对比的芯片</div> : null}
      </div>

      <div className="curve-legend" aria-label="按品牌分组的曲线图例">
        {brandGroups.map((group) => {
          const groupKeys = group.curves.map((curve) => curveKey(curve));
          const visibleCount = groupKeys.filter((key) => visibleKeys.has(key)).length;
          const brandActive = visibleCount === groupKeys.length;
          const brandPartial = visibleCount > 0 && visibleCount < groupKeys.length;

          return (
            <div className="curve-legend-row" key={group.brand}>
              <button
                aria-pressed={brandActive}
                className={`curve-legend-brand${brandActive ? " active" : ""}${brandPartial ? " partial" : ""}`}
                onClick={() => onToggleGroup(groupKeys, !brandActive)}
                style={{ ["--brand-color" as string]: getColor(group.brand) }}
                type="button"
              >
                <i style={{ background: getColor(group.brand) }} />
                <strong>{group.brand}</strong>
                <small>{visibleCount}/{group.curves.length}</small>
              </button>
              <div className="curve-legend-scroll">
                {group.curves.map((curve) => {
                  const key = curveKey(curve);
                  const active = visibleKeys.has(key);
                  const color = colorByKey.get(key) ?? getCurveColor(curve, indexByKey.get(key) ?? 0);
                  const gpuLabel = showGpuLabel ? getCurveGpuLabel(curve.model) : undefined;
                  return (
                    <button
                      aria-pressed={active}
                      className={`curve-legend-chip${active ? " active" : ""}`}
                      key={key}
                      onClick={() => onToggle(key)}
                      type="button"
                    >
                      <i style={{ background: color }} />
                      <span>
                        <strong>{curve.model}</strong>
                        {gpuLabel ? <small>{gpuLabel}</small> : null}
                      </span>
                      <b>{formatNumber(curve.efficiency)} 分/W</b>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function niceTicks(min: number, max: number, count: number) {
  if (max <= min) return [0, 1];
  const span = max - min;
  const step = niceStep(span / Math.max(count - 1, 1));
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let value = start; value <= end + step / 2; value += step) {
    ticks.push(Number(value.toFixed(6)));
  }
  return ticks;
}

function niceStep(raw: number) {
  const exponent = Math.floor(Math.log10(raw));
  const fraction = raw / 10 ** exponent;
  let niceFraction = 1;
  if (fraction <= 1) niceFraction = 1;
  else if (fraction <= 2) niceFraction = 2;
  else if (fraction <= 5) niceFraction = 5;
  else niceFraction = 10;
  return niceFraction * 10 ** exponent;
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
