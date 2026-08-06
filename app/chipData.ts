export type RankingItem = {
  brand: string;
  model: string;
  score: number;
  unit: string;
  extra?: number;
  stability?: number;
};

export type CurvePoint = { x: number; y: number };

export type CurveSeries = {
  brand: string;
  model: string;
  efficiency: number;
  bestEfficiency: number;
  peak: number;
  sweetSpotPower: number;
  points: CurvePoint[];
};

export const brandColors: Record<string, string> = {
  Apple: '#7aa7d9',
  苹果: '#7aa7d9',
  Qualcomm: '#ee6b2f',
  高通: '#ee6b2f',
  MediaTek: '#f0a22e',
  联发科: '#f0a22e',
  AMD: '#d95c37',
  NVIDIA: '#68b84f',
  Intel: '#51a7d9',
  Samsung: '#4bb7df',
  三星: '#4bb7df',
  Huawei: '#d94747',
  华为: '#d94747',
  Google: '#4c83d9',
  谷歌: '#4c83d9',
  Xiaomi: '#ff7a2f',
  小米: '#ff7a2f',
  Unisoc: '#9b5bb5',
  紫光: '#9b5bb5',
  Broadcom: '#c83d4a',
  博通: '#c83d4a',
  晶晨: '#6c86c8'
};

export const chipData = {
  "mobileCpuPerformance": [
    {
      "brand": "苹果",
      "model": "M4 (4+6)",
      "score": 348.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "M4 (3+6)",
      "score": 325.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "score": 299.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "score": 296.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A19",
      "score": 278,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "score": 267.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 249.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 241.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 240.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 236.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "M2 (iPad Pro)",
      "score": 236.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A18",
      "score": 232.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 228.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "M1 (iPad Air)",
      "score": 205.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9300",
      "score": 204.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 202.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 196.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 186.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 174.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 172.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A15 (iPhone 13 PM)",
      "score": 164.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 158.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A15 (iPhone 13)",
      "score": 157.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 148.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 146.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 146.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 142,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A14 (iPad)",
      "score": 141.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 139.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 138.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 138.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 137.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 131.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 131.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 131.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "score": 126.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 125.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 123.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 120.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 119.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 117.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 116.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 116.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 888+",
      "score": 114.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 114.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 114.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 113.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 110.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WL",
      "score": 109.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 108.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000E",
      "score": 107.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 865+",
      "score": 103.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 870",
      "score": 103.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 100,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 1080",
      "score": 97.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1200(8050)",
      "score": 96.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A12(iPad)",
      "score": 95.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A12",
      "score": 95.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 94.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 990 5G",
      "score": 91.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000SL",
      "score": 90.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 990",
      "score": 89,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7s Gen2",
      "score": 88.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1100",
      "score": 88.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 87.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 87.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "微软SQ1",
      "score": 87.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 782G",
      "score": 87.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "迅鲲 1300T",
      "score": 87.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1000+",
      "score": 86.8,
      "unit": "综合性能指数"
    }
  ],
  "mobileGpuPerformance": [
    {
      "brand": "苹果",
      "model": "M4 (4+6)",
      "score": 696.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "M4 (3+6)",
      "score": 695.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "score": 654.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "score": 611,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "score": 587.3,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "M2 (iPad Pro)",
      "score": 524.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 501.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A19",
      "score": 496.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 489.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 484.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 458.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9300",
      "score": 452.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 424.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 403.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "M1 (iPad Air)",
      "score": 391,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A18",
      "score": 364.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 336.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 329.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 321.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 315.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 312.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 296.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 265.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 264.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 262.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 255.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 255.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 248.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A15 (5GPU)",
      "score": 240.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 219,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A15 (4GPU)",
      "score": 203.3,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 197.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A14(iPad)",
      "score": 195.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 193.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 188.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 177.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "微软SQ1",
      "score": 167.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 163.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 158.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 157.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 153.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 143.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 142.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000E",
      "score": 140,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "score": 139.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 136.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 133.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 131.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 124.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 888+",
      "score": 123.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 123.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 115.3,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A12(ipad)",
      "score": 111.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000SL",
      "score": 107.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WL",
      "score": 107.3,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 865+",
      "score": 107.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 7200Ultra",
      "score": 106.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 870",
      "score": 105.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 1080",
      "score": 100.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 100,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A12",
      "score": 96.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1200(8050)",
      "score": 94.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 8000",
      "score": 91,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A10X",
      "score": 89.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1100",
      "score": 88.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 990",
      "score": 87.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1000+",
      "score": 87.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 860",
      "score": 86.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 855+",
      "score": 86.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 990 5G",
      "score": 86.4,
      "unit": "综合图形指数"
    }
  ],
  "mobileCpuEfficiency": [
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 171.5,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 166.1,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 162.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 152.5,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 149.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9300+",
      "score": 144,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 138.3,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 129.2,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 123.2,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 121.4,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 120.5,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 119.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 119,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 115.7,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 114.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 8300 Ultra",
      "score": 114.6,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 112.1,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 112,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 107.5,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 106.3,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 104.4,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 103.1,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 100,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 98.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 94.2,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 93.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 92.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1200",
      "score": 91.6,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 695",
      "score": 90.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 855",
      "score": 87.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7 Gen1",
      "score": 87.3,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 86.6,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 820",
      "score": 84.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen2",
      "score": 82.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1080",
      "score": 82.7,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen1",
      "score": 81.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 81.7,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 920",
      "score": 81,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 99",
      "score": 77.3,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 810",
      "score": 72.5,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 800U",
      "score": 71.8,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 700",
      "score": 68.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 845",
      "score": 67.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T8200",
      "score": 61.2,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 662",
      "score": 52.7,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 85",
      "score": 51.2,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 7420",
      "score": 33.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 820",
      "score": 27.9,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 808",
      "score": 22,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 810",
      "score": 20.6,
      "unit": "CPU 能效指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 805",
      "score": 15.9,
      "unit": "CPU 能效指数"
    }
  ],
  "mobileGpuSustained": [
    {
      "brand": "苹果",
      "model": "M4(4+6)",
      "score": 9133,
      "unit": "3DMark WLE 峰值分",
      "extra": 71,
      "stability": 71
    },
    {
      "brand": "苹果",
      "model": "M4(3+6)",
      "score": 9105,
      "unit": "3DMark WLE 峰值分",
      "extra": 72,
      "stability": 72
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 7130,
      "unit": "3DMark WLE 峰值分",
      "extra": 58,
      "stability": 58
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 6949,
      "unit": "3DMark WLE 峰值分",
      "extra": 58,
      "stability": 58
    },
    {
      "brand": "苹果",
      "model": "M2(iPad Pro)",
      "score": 6932,
      "unit": "3DMark WLE 峰值分",
      "extra": 70,
      "stability": 70
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 6604,
      "unit": "3DMark WLE 峰值分",
      "extra": 70,
      "stability": 70
    },
    {
      "brand": "联发科",
      "model": "天玑 9300",
      "score": 5822,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.7,
      "stability": 74.7
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 5683,
      "unit": "3DMark WLE 峰值分",
      "extra": 82,
      "stability": 82
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 5170,
      "unit": "3DMark WLE 峰值分",
      "extra": 89.6,
      "stability": 89.6
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 5148,
      "unit": "3DMark WLE 峰值分",
      "extra": 76,
      "stability": 76
    },
    {
      "brand": "苹果",
      "model": "M1(iPad Air)",
      "score": 5123,
      "unit": "3DMark WLE 峰值分",
      "extra": 72,
      "stability": 72
    },
    {
      "brand": "苹果",
      "model": "A18",
      "score": 4588,
      "unit": "3DMark WLE 峰值分",
      "extra": 78,
      "stability": 78
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 4384,
      "unit": "3DMark WLE 峰值分",
      "extra": 60,
      "stability": 60
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 4345,
      "unit": "3DMark WLE 峰值分",
      "extra": 63.7,
      "stability": 63.7
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 4128,
      "unit": "3DMark WLE 峰值分",
      "extra": 80,
      "stability": 80
    },
    {
      "brand": "高通",
      "model": "8 Gen2领先版(红魔)",
      "score": 3926,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.4,
      "stability": 98.4
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 3900,
      "unit": "3DMark WLE 峰值分",
      "extra": 73,
      "stability": 73
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 3782,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.7,
      "stability": 78.7
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 3776,
      "unit": "3DMark WLE 峰值分",
      "extra": 76.7,
      "stability": 76.7
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 3544,
      "unit": "3DMark WLE 峰值分",
      "extra": 75.5,
      "stability": 75.5
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 3383,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.6,
      "stability": 74.6
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 3251,
      "unit": "3DMark WLE 峰值分",
      "extra": 77,
      "stability": 77
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 3230,
      "unit": "3DMark WLE 峰值分",
      "extra": 83.9,
      "stability": 83.9
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 3140,
      "unit": "3DMark WLE 峰值分",
      "extra": 77.6,
      "stability": 77.6
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 3091,
      "unit": "3DMark WLE 峰值分",
      "extra": 85.8,
      "stability": 85.8
    },
    {
      "brand": "苹果",
      "model": "A15(5GPU)",
      "score": 3056,
      "unit": "3DMark WLE 峰值分",
      "extra": 77.2,
      "stability": 77.2
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 2815,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.9,
      "stability": 74.9
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 2613,
      "unit": "3DMark WLE 峰值分",
      "extra": 62.3,
      "stability": 62.3
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 2576,
      "unit": "3DMark WLE 峰值分",
      "extra": 69,
      "stability": 69
    },
    {
      "brand": "苹果",
      "model": "A15(4GPU)",
      "score": 2560,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.5,
      "stability": 78.5
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 2455,
      "unit": "3DMark WLE 峰值分",
      "extra": 63,
      "stability": 63
    },
    {
      "brand": "苹果",
      "model": "A14(iPad)",
      "score": 2396,
      "unit": "3DMark WLE 峰值分",
      "extra": 83,
      "stability": 83
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 2360,
      "unit": "3DMark WLE 峰值分",
      "extra": 88.3,
      "stability": 88.3
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 2134,
      "unit": "3DMark WLE 峰值分",
      "extra": 66.2,
      "stability": 66.2
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 2131,
      "unit": "3DMark WLE 峰值分",
      "extra": 66.7,
      "stability": 66.7
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 2088,
      "unit": "3DMark WLE 峰值分",
      "extra": 47,
      "stability": 47
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 1977,
      "unit": "3DMark WLE 峰值分",
      "extra": 86.1,
      "stability": 86.1
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 1911,
      "unit": "3DMark WLE 峰值分",
      "extra": 67.2,
      "stability": 67.2
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 1894,
      "unit": "3DMark WLE 峰值分",
      "extra": 82,
      "stability": 82
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 1884,
      "unit": "3DMark WLE 峰值分",
      "extra": 71.2,
      "stability": 71.2
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 1770,
      "unit": "3DMark WLE 峰值分",
      "extra": 63.7,
      "stability": 63.7
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 1587,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.7,
      "stability": 99.7
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "score": 1578,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.4,
      "stability": 99.4
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 1554,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.5,
      "stability": 78.5
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 1539,
      "unit": "3DMark WLE 峰值分",
      "extra": 94.6,
      "stability": 94.6
    }
  ],
  "desktopCpu": [
    {
      "brand": "AMD",
      "model": "R9 9950X3D2 Pro",
      "score": 45016,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9950X Pro",
      "score": 44489,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 7 270K Plus",
      "score": 44417,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D2",
      "score": 44294,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D Pro",
      "score": 44203,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 9 285K",
      "score": 43176,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-14900KS",
      "score": 42851,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-14900K/KF",
      "score": 42217,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D",
      "score": 41732,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-13900KS",
      "score": 41196,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9950X",
      "score": 41168,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-13900K/KF",
      "score": 40779,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7950X Pro",
      "score": 39352,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7950X",
      "score": 38514,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7950X3D Pro",
      "score": 36792,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 7 265K",
      "score": 36324,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7950X3D",
      "score": 35996,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i7-14700K/KF",
      "score": 35583,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9900X Pro",
      "score": 34935,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 250K Plus",
      "score": 32431,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 9900X",
      "score": 32374,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i7-13700K/KF",
      "score": 30819,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7900X Pro",
      "score": 30145,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 5950X Pro",
      "score": 29771,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 7900X",
      "score": 29358,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 5950X",
      "score": 29118,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-12900KS",
      "score": 28983,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-12900K/KF",
      "score": 27853,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 245K",
      "score": 25392,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i5-14600K/KF",
      "score": 24858,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i5-13600K/KF",
      "score": 24359,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9700X Pro",
      "score": 24297,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9850X3D Pro",
      "score": 24127,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 5900X Pro",
      "score": 23548,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9800X3D Pro",
      "score": 23327,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9850X3D",
      "score": 23257,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9800X3D",
      "score": 22965,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i7-12700K/KF",
      "score": 22921,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R9 5900X",
      "score": 22878,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 7700X Pro",
      "score": 20543,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 9700X",
      "score": 20455,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 7700X",
      "score": 19962,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 7800X3D Pro",
      "score": 18492,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R7 7800X3D",
      "score": 18044,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R5 9600X Pro",
      "score": 17965,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 230F",
      "score": 17953,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i5-12600K/KF",
      "score": 17522,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i5-14490F",
      "score": 17111,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "AMD",
      "model": "R5 9500F Pro",
      "score": 17080,
      "unit": "CineBench R23 多核分"
    },
    {
      "brand": "Intel",
      "model": "i9-10900K",
      "score": 16568,
      "unit": "CineBench R23 多核分"
    }
  ],
  "desktopGpu": [
    {
      "brand": "NVIDIA",
      "model": "RTX 5090D",
      "score": 48733,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5090D V2",
      "score": 47786,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4090",
      "score": 36823,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4090D",
      "score": 34736,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5080",
      "score": 32281,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 7900 XTX",
      "score": 31222,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 9070 XT",
      "score": 30683,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4080 Super",
      "score": 29132,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4080",
      "score": 28225,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 7900 XT",
      "score": 27981,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070 Ti",
      "score": 27853,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 9070",
      "score": 26765,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Ti Super",
      "score": 24825,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Ti",
      "score": 23159,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3090 Ti",
      "score": 22435,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070",
      "score": 22387,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6950 XT",
      "score": 22358,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 9070 GRE",
      "score": 22357,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Super",
      "score": 21452,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 7900 GRE",
      "score": 21335,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6900 XT",
      "score": 20700,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3090",
      "score": 20277,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 7800 XT",
      "score": 20216,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6800 XT",
      "score": 20102,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 Ti",
      "score": 19781,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080",
      "score": 18676,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6900 XT LC",
      "score": 18528,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070",
      "score": 18157,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6800 XT OC",
      "score": 17424,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080",
      "score": 17224,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 7700 XT",
      "score": 17081,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6800",
      "score": 16584,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060 Ti 16G",
      "score": 16253,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 9060 XT 16G",
      "score": 16242,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 9060 XT 8G",
      "score": 16213,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060 Ti 8G",
      "score": 16146,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Ti",
      "score": 15368,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "Intel",
      "model": "Arc B580",
      "score": 14941,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6800",
      "score": 14893,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070 Ti",
      "score": 14768,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Ti FE",
      "score": 13857,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060",
      "score": 13853,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070",
      "score": 13789,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "Intel",
      "model": "Arc A770",
      "score": 13722,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "Intel",
      "model": "Arc A770 16G",
      "score": 13666,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060 Ti",
      "score": 13595,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6750 XT",
      "score": 13541,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060 Ti 8G",
      "score": 13539,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6750 GRE",
      "score": 13014,
      "unit": "3DMark Time Spy DX12 图形分"
    },
    {
      "brand": "AMD",
      "model": "RX 6700 XT",
      "score": 12979,
      "unit": "3DMark Time Spy DX12 图形分"
    }
  ],
  "mobileCpuCurves": [
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "points": [
        {
          "x": 1.01,
          "y": 532
        },
        {
          "x": 1.36,
          "y": 699
        },
        {
          "x": 1.89,
          "y": 927
        },
        {
          "x": 2.24,
          "y": 1065
        },
        {
          "x": 2.77,
          "y": 1254
        },
        {
          "x": 3.12,
          "y": 1369
        },
        {
          "x": 3.47,
          "y": 1475
        },
        {
          "x": 4,
          "y": 1620
        },
        {
          "x": 4.35,
          "y": 1708
        },
        {
          "x": 4.88,
          "y": 1828
        },
        {
          "x": 5.23,
          "y": 1901
        },
        {
          "x": 5.76,
          "y": 2000
        },
        {
          "x": 6.11,
          "y": 2060
        },
        {
          "x": 6.46,
          "y": 2116
        },
        {
          "x": 6.99,
          "y": 2192
        },
        {
          "x": 7.34,
          "y": 2239
        },
        {
          "x": 7.87,
          "y": 2302
        },
        {
          "x": 8.22,
          "y": 2340
        },
        {
          "x": 8.58,
          "y": 2376
        },
        {
          "x": 9.1,
          "y": 2424
        },
        {
          "x": 9.46,
          "y": 2454
        },
        {
          "x": 9.98,
          "y": 2494
        },
        {
          "x": 10.34,
          "y": 2518
        },
        {
          "x": 10.86,
          "y": 2551
        },
        {
          "x": 11.22,
          "y": 2571
        },
        {
          "x": 11.57,
          "y": 2590
        },
        {
          "x": 12.1,
          "y": 2616
        },
        {
          "x": 12.45,
          "y": 2631
        },
        {
          "x": 12.98,
          "y": 2652
        },
        {
          "x": 13.33,
          "y": 2665
        },
        {
          "x": 13.68,
          "y": 2677
        },
        {
          "x": 14.21,
          "y": 2693
        },
        {
          "x": 14.56,
          "y": 2703
        },
        {
          "x": 15.09,
          "y": 2716
        },
        {
          "x": 15.44,
          "y": 2724
        },
        {
          "x": 15.97,
          "y": 2736
        },
        {
          "x": 16.32,
          "y": 2742
        },
        {
          "x": 16.67,
          "y": 2749
        },
        {
          "x": 17.2,
          "y": 2757
        },
        {
          "x": 17.55,
          "y": 2762
        },
        {
          "x": 18.08,
          "y": 2769
        },
        {
          "x": 18.43,
          "y": 2774
        }
      ],
      "efficiency": 264.2,
      "bestEfficiency": 467.7,
      "peak": 2774,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "points": [
        {
          "x": 0.89,
          "y": 413
        },
        {
          "x": 1.16,
          "y": 482
        },
        {
          "x": 1.56,
          "y": 584
        },
        {
          "x": 1.82,
          "y": 650
        },
        {
          "x": 2.23,
          "y": 748
        },
        {
          "x": 2.49,
          "y": 811
        },
        {
          "x": 2.76,
          "y": 873
        },
        {
          "x": 3.16,
          "y": 962
        },
        {
          "x": 3.43,
          "y": 1020
        },
        {
          "x": 3.83,
          "y": 1102
        },
        {
          "x": 4.09,
          "y": 1154
        },
        {
          "x": 4.5,
          "y": 1228
        },
        {
          "x": 4.76,
          "y": 1275
        },
        {
          "x": 5.03,
          "y": 1320
        },
        {
          "x": 5.43,
          "y": 1382
        },
        {
          "x": 5.7,
          "y": 1422
        },
        {
          "x": 6.1,
          "y": 1477
        },
        {
          "x": 6.36,
          "y": 1511
        },
        {
          "x": 6.63,
          "y": 1543
        },
        {
          "x": 7.03,
          "y": 1588
        },
        {
          "x": 7.3,
          "y": 1616
        },
        {
          "x": 7.7,
          "y": 1654
        },
        {
          "x": 7.97,
          "y": 1678
        },
        {
          "x": 8.37,
          "y": 1711
        },
        {
          "x": 8.64,
          "y": 1731
        },
        {
          "x": 8.9,
          "y": 1749
        },
        {
          "x": 9.3,
          "y": 1775
        },
        {
          "x": 9.57,
          "y": 1790
        },
        {
          "x": 9.97,
          "y": 1812
        },
        {
          "x": 10.24,
          "y": 1825
        },
        {
          "x": 10.5,
          "y": 1837
        },
        {
          "x": 10.91,
          "y": 1854
        },
        {
          "x": 11.17,
          "y": 1864
        },
        {
          "x": 11.57,
          "y": 1878
        },
        {
          "x": 11.84,
          "y": 1886
        },
        {
          "x": 12.24,
          "y": 1897
        },
        {
          "x": 12.51,
          "y": 1904
        },
        {
          "x": 12.77,
          "y": 1911
        },
        {
          "x": 13.18,
          "y": 1919
        },
        {
          "x": 13.44,
          "y": 1925
        },
        {
          "x": 13.84,
          "y": 1932
        },
        {
          "x": 14.11,
          "y": 1936
        }
      ],
      "efficiency": 214.6,
      "bestEfficiency": 330.6,
      "peak": 1936,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "points": [
        {
          "x": 1.51,
          "y": 473
        },
        {
          "x": 1.7,
          "y": 521
        },
        {
          "x": 1.98,
          "y": 590
        },
        {
          "x": 2.17,
          "y": 633
        },
        {
          "x": 2.46,
          "y": 695
        },
        {
          "x": 2.65,
          "y": 734
        },
        {
          "x": 2.84,
          "y": 772
        },
        {
          "x": 3.12,
          "y": 825
        },
        {
          "x": 3.31,
          "y": 859
        },
        {
          "x": 3.6,
          "y": 907
        },
        {
          "x": 3.79,
          "y": 937
        },
        {
          "x": 4.07,
          "y": 980
        },
        {
          "x": 4.26,
          "y": 1007
        },
        {
          "x": 4.45,
          "y": 1033
        },
        {
          "x": 4.73,
          "y": 1070
        },
        {
          "x": 4.92,
          "y": 1094
        },
        {
          "x": 5.21,
          "y": 1127
        },
        {
          "x": 5.4,
          "y": 1148
        },
        {
          "x": 5.59,
          "y": 1168
        },
        {
          "x": 5.87,
          "y": 1197
        },
        {
          "x": 6.06,
          "y": 1215
        },
        {
          "x": 6.35,
          "y": 1241
        },
        {
          "x": 6.54,
          "y": 1257
        },
        {
          "x": 6.82,
          "y": 1280
        },
        {
          "x": 7.01,
          "y": 1295
        },
        {
          "x": 7.2,
          "y": 1309
        },
        {
          "x": 7.49,
          "y": 1329
        },
        {
          "x": 7.68,
          "y": 1342
        },
        {
          "x": 7.96,
          "y": 1360
        },
        {
          "x": 8.15,
          "y": 1371
        },
        {
          "x": 8.34,
          "y": 1382
        },
        {
          "x": 8.62,
          "y": 1397
        },
        {
          "x": 8.81,
          "y": 1407
        },
        {
          "x": 9.1,
          "y": 1421
        },
        {
          "x": 9.29,
          "y": 1430
        },
        {
          "x": 9.57,
          "y": 1442
        },
        {
          "x": 9.76,
          "y": 1450
        },
        {
          "x": 9.95,
          "y": 1458
        },
        {
          "x": 10.24,
          "y": 1468
        },
        {
          "x": 10.43,
          "y": 1475
        },
        {
          "x": 10.71,
          "y": 1485
        },
        {
          "x": 10.9,
          "y": 1491
        }
      ],
      "efficiency": 200.6,
      "bestEfficiency": 294.3,
      "peak": 1491,
      "sweetSpotPower": 2.1
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "points": [
        {
          "x": 1.54,
          "y": 436
        },
        {
          "x": 1.91,
          "y": 560
        },
        {
          "x": 2.47,
          "y": 733
        },
        {
          "x": 2.85,
          "y": 839
        },
        {
          "x": 3.4,
          "y": 988
        },
        {
          "x": 3.78,
          "y": 1079
        },
        {
          "x": 4.15,
          "y": 1166
        },
        {
          "x": 4.71,
          "y": 1286
        },
        {
          "x": 5.08,
          "y": 1360
        },
        {
          "x": 5.64,
          "y": 1463
        },
        {
          "x": 6.02,
          "y": 1527
        },
        {
          "x": 6.57,
          "y": 1616
        },
        {
          "x": 6.95,
          "y": 1671
        },
        {
          "x": 7.32,
          "y": 1722
        },
        {
          "x": 7.88,
          "y": 1794
        },
        {
          "x": 8.25,
          "y": 1838
        },
        {
          "x": 8.81,
          "y": 1900
        },
        {
          "x": 9.19,
          "y": 1938
        },
        {
          "x": 9.56,
          "y": 1974
        },
        {
          "x": 10.12,
          "y": 2024
        },
        {
          "x": 10.49,
          "y": 2055
        },
        {
          "x": 11.05,
          "y": 2098
        },
        {
          "x": 11.42,
          "y": 2124
        },
        {
          "x": 11.98,
          "y": 2161
        },
        {
          "x": 12.35,
          "y": 2184
        },
        {
          "x": 12.73,
          "y": 2206
        },
        {
          "x": 13.29,
          "y": 2235
        },
        {
          "x": 13.66,
          "y": 2254
        },
        {
          "x": 14.22,
          "y": 2280
        },
        {
          "x": 14.59,
          "y": 2295
        },
        {
          "x": 14.97,
          "y": 2310
        },
        {
          "x": 15.52,
          "y": 2331
        },
        {
          "x": 15.9,
          "y": 2344
        },
        {
          "x": 16.46,
          "y": 2362
        },
        {
          "x": 16.83,
          "y": 2373
        },
        {
          "x": 17.39,
          "y": 2388
        },
        {
          "x": 17.76,
          "y": 2398
        },
        {
          "x": 18.14,
          "y": 2407
        },
        {
          "x": 18.69,
          "y": 2419
        },
        {
          "x": 19.07,
          "y": 2427
        },
        {
          "x": 19.63,
          "y": 2437
        },
        {
          "x": 20,
          "y": 2444
        }
      ],
      "efficiency": 191.9,
      "bestEfficiency": 290.1,
      "peak": 2444,
      "sweetSpotPower": 3.4
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "points": [
        {
          "x": 1.26,
          "y": 357
        },
        {
          "x": 1.58,
          "y": 469
        },
        {
          "x": 2.07,
          "y": 624
        },
        {
          "x": 2.4,
          "y": 719
        },
        {
          "x": 2.88,
          "y": 851
        },
        {
          "x": 3.21,
          "y": 932
        },
        {
          "x": 3.53,
          "y": 1007
        },
        {
          "x": 4.02,
          "y": 1112
        },
        {
          "x": 4.35,
          "y": 1176
        },
        {
          "x": 4.83,
          "y": 1265
        },
        {
          "x": 5.16,
          "y": 1320
        },
        {
          "x": 5.65,
          "y": 1395
        },
        {
          "x": 5.97,
          "y": 1441
        },
        {
          "x": 6.3,
          "y": 1485
        },
        {
          "x": 6.78,
          "y": 1545
        },
        {
          "x": 7.11,
          "y": 1582
        },
        {
          "x": 7.59,
          "y": 1632
        },
        {
          "x": 7.92,
          "y": 1664
        },
        {
          "x": 8.24,
          "y": 1693
        },
        {
          "x": 8.73,
          "y": 1733
        },
        {
          "x": 9.06,
          "y": 1758
        },
        {
          "x": 9.54,
          "y": 1793
        },
        {
          "x": 9.87,
          "y": 1814
        },
        {
          "x": 10.36,
          "y": 1843
        },
        {
          "x": 10.68,
          "y": 1861
        },
        {
          "x": 11.01,
          "y": 1878
        },
        {
          "x": 11.49,
          "y": 1901
        },
        {
          "x": 11.82,
          "y": 1915
        },
        {
          "x": 12.3,
          "y": 1935
        },
        {
          "x": 12.63,
          "y": 1947
        },
        {
          "x": 12.95,
          "y": 1958
        },
        {
          "x": 13.44,
          "y": 1974
        },
        {
          "x": 13.77,
          "y": 1983
        },
        {
          "x": 14.25,
          "y": 1997
        },
        {
          "x": 14.58,
          "y": 2005
        },
        {
          "x": 15.07,
          "y": 2016
        },
        {
          "x": 15.39,
          "y": 2023
        },
        {
          "x": 15.72,
          "y": 2029
        },
        {
          "x": 16.2,
          "y": 2038
        },
        {
          "x": 16.53,
          "y": 2044
        },
        {
          "x": 17.02,
          "y": 2052
        },
        {
          "x": 17.34,
          "y": 2056
        }
      ],
      "efficiency": 190.6,
      "bestEfficiency": 294.9,
      "peak": 2056,
      "sweetSpotPower": 2.9
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "points": [
        {
          "x": 1.48,
          "y": 556
        },
        {
          "x": 1.81,
          "y": 633
        },
        {
          "x": 2.31,
          "y": 743
        },
        {
          "x": 2.65,
          "y": 812
        },
        {
          "x": 3.15,
          "y": 910
        },
        {
          "x": 3.48,
          "y": 971
        },
        {
          "x": 3.82,
          "y": 1030
        },
        {
          "x": 4.32,
          "y": 1114
        },
        {
          "x": 4.65,
          "y": 1167
        },
        {
          "x": 5.15,
          "y": 1241
        },
        {
          "x": 5.48,
          "y": 1288
        },
        {
          "x": 5.99,
          "y": 1355
        },
        {
          "x": 6.32,
          "y": 1397
        },
        {
          "x": 6.65,
          "y": 1438
        },
        {
          "x": 7.15,
          "y": 1495
        },
        {
          "x": 7.49,
          "y": 1531
        },
        {
          "x": 7.99,
          "y": 1582
        },
        {
          "x": 8.32,
          "y": 1614
        },
        {
          "x": 8.66,
          "y": 1645
        },
        {
          "x": 9.16,
          "y": 1689
        },
        {
          "x": 9.49,
          "y": 1716
        },
        {
          "x": 9.99,
          "y": 1755
        },
        {
          "x": 10.32,
          "y": 1780
        },
        {
          "x": 10.82,
          "y": 1815
        },
        {
          "x": 11.16,
          "y": 1837
        },
        {
          "x": 11.49,
          "y": 1858
        },
        {
          "x": 11.99,
          "y": 1888
        },
        {
          "x": 12.33,
          "y": 1907
        },
        {
          "x": 12.83,
          "y": 1933
        },
        {
          "x": 13.16,
          "y": 1950
        },
        {
          "x": 13.49,
          "y": 1966
        },
        {
          "x": 14,
          "y": 1989
        },
        {
          "x": 14.33,
          "y": 2003
        },
        {
          "x": 14.83,
          "y": 2024
        },
        {
          "x": 15.16,
          "y": 2037
        },
        {
          "x": 15.66,
          "y": 2055
        },
        {
          "x": 16,
          "y": 2066
        },
        {
          "x": 16.33,
          "y": 2077
        },
        {
          "x": 16.83,
          "y": 2093
        },
        {
          "x": 17.17,
          "y": 2103
        },
        {
          "x": 17.67,
          "y": 2117
        },
        {
          "x": 18,
          "y": 2126
        }
      ],
      "efficiency": 181.3,
      "bestEfficiency": 294.3,
      "peak": 2126,
      "sweetSpotPower": 3
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "points": [
        {
          "x": 12.29,
          "y": 2201
        },
        {
          "x": 12.32,
          "y": 2216
        },
        {
          "x": 12.41,
          "y": 2216
        },
        {
          "x": 12.46,
          "y": 2233
        },
        {
          "x": 12.51,
          "y": 2201
        },
        {
          "x": 12.54,
          "y": 2231
        },
        {
          "x": 12.55,
          "y": 2222
        },
        {
          "x": 12.56,
          "y": 2243
        },
        {
          "x": 12.57,
          "y": 2219
        },
        {
          "x": 12.58,
          "y": 2238
        },
        {
          "x": 12.59,
          "y": 2224
        },
        {
          "x": 12.6,
          "y": 2219
        },
        {
          "x": 12.61,
          "y": 2221
        },
        {
          "x": 12.61,
          "y": 2237
        },
        {
          "x": 12.62,
          "y": 2243
        },
        {
          "x": 12.63,
          "y": 2220
        },
        {
          "x": 12.64,
          "y": 2226
        },
        {
          "x": 12.64,
          "y": 2229
        },
        {
          "x": 12.73,
          "y": 2238
        },
        {
          "x": 12.74,
          "y": 2244
        },
        {
          "x": 12.79,
          "y": 2238
        },
        {
          "x": 12.8,
          "y": 2237
        },
        {
          "x": 12.81,
          "y": 2227
        },
        {
          "x": 12.81,
          "y": 2231
        },
        {
          "x": 12.82,
          "y": 2221
        },
        {
          "x": 12.84,
          "y": 2231
        },
        {
          "x": 12.87,
          "y": 2232
        },
        {
          "x": 12.89,
          "y": 2223
        },
        {
          "x": 12.91,
          "y": 2226
        },
        {
          "x": 12.93,
          "y": 2232
        },
        {
          "x": 12.94,
          "y": 2224
        },
        {
          "x": 12.97,
          "y": 2210
        },
        {
          "x": 12.98,
          "y": 2226
        },
        {
          "x": 12.99,
          "y": 2230
        },
        {
          "x": 13,
          "y": 2224
        },
        {
          "x": 13.01,
          "y": 2226
        },
        {
          "x": 13.02,
          "y": 2206
        },
        {
          "x": 13.03,
          "y": 2226
        },
        {
          "x": 13.05,
          "y": 2210
        },
        {
          "x": 13.05,
          "y": 2230
        },
        {
          "x": 13.07,
          "y": 2207
        },
        {
          "x": 13.07,
          "y": 2210
        }
      ],
      "efficiency": 174.4,
      "bestEfficiency": 181.6,
      "peak": 2244,
      "sweetSpotPower": 12.4
    },
    {
      "brand": "苹果",
      "model": "A19",
      "points": [
        {
          "x": 11.8,
          "y": 2052
        },
        {
          "x": 11.83,
          "y": 2067
        },
        {
          "x": 11.83,
          "y": 2067
        },
        {
          "x": 11.86,
          "y": 2094
        },
        {
          "x": 11.87,
          "y": 2086
        },
        {
          "x": 11.92,
          "y": 2067
        },
        {
          "x": 11.92,
          "y": 2052
        },
        {
          "x": 11.97,
          "y": 2084
        },
        {
          "x": 11.99,
          "y": 2052
        },
        {
          "x": 11.99,
          "y": 2094
        },
        {
          "x": 12.02,
          "y": 2094
        },
        {
          "x": 12.02,
          "y": 2052
        },
        {
          "x": 12.05,
          "y": 2082
        },
        {
          "x": 12.05,
          "y": 2086
        },
        {
          "x": 12.06,
          "y": 2089
        },
        {
          "x": 12.06,
          "y": 2092
        },
        {
          "x": 12.07,
          "y": 2052
        },
        {
          "x": 12.08,
          "y": 2085
        },
        {
          "x": 12.08,
          "y": 2082
        },
        {
          "x": 12.08,
          "y": 2078
        },
        {
          "x": 12.08,
          "y": 2087
        },
        {
          "x": 12.08,
          "y": 2095
        },
        {
          "x": 12.09,
          "y": 2075
        },
        {
          "x": 12.1,
          "y": 2052
        },
        {
          "x": 12.1,
          "y": 2095
        },
        {
          "x": 12.1,
          "y": 2089
        },
        {
          "x": 12.1,
          "y": 2069
        },
        {
          "x": 12.11,
          "y": 2075
        },
        {
          "x": 12.11,
          "y": 2070
        },
        {
          "x": 12.12,
          "y": 2072
        },
        {
          "x": 12.12,
          "y": 2073
        },
        {
          "x": 12.12,
          "y": 2077
        },
        {
          "x": 12.12,
          "y": 2078
        },
        {
          "x": 12.12,
          "y": 2082
        },
        {
          "x": 12.13,
          "y": 2093
        },
        {
          "x": 12.14,
          "y": 2092
        },
        {
          "x": 12.14,
          "y": 2071
        },
        {
          "x": 12.14,
          "y": 2071
        },
        {
          "x": 12.14,
          "y": 2089
        },
        {
          "x": 12.15,
          "y": 2077
        },
        {
          "x": 12.15,
          "y": 2082
        },
        {
          "x": 12.15,
          "y": 2079
        }
      ],
      "efficiency": 172.3,
      "bestEfficiency": 176.5,
      "peak": 2095,
      "sweetSpotPower": 11.9
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "points": [
        {
          "x": 12.01,
          "y": 1865
        },
        {
          "x": 12.07,
          "y": 1908
        },
        {
          "x": 12.13,
          "y": 1865
        },
        {
          "x": 12.2,
          "y": 1908
        },
        {
          "x": 12.26,
          "y": 1877
        },
        {
          "x": 12.27,
          "y": 1901
        },
        {
          "x": 12.28,
          "y": 1868
        },
        {
          "x": 12.29,
          "y": 1878
        },
        {
          "x": 12.29,
          "y": 1881
        },
        {
          "x": 12.29,
          "y": 1900
        },
        {
          "x": 12.3,
          "y": 1892
        },
        {
          "x": 12.3,
          "y": 1891
        },
        {
          "x": 12.32,
          "y": 1865
        },
        {
          "x": 12.32,
          "y": 1890
        },
        {
          "x": 12.32,
          "y": 1884
        },
        {
          "x": 12.33,
          "y": 1883
        },
        {
          "x": 12.34,
          "y": 1893
        },
        {
          "x": 12.34,
          "y": 1899
        },
        {
          "x": 12.34,
          "y": 1875
        },
        {
          "x": 12.35,
          "y": 1889
        },
        {
          "x": 12.36,
          "y": 1871
        },
        {
          "x": 12.37,
          "y": 1881
        },
        {
          "x": 12.45,
          "y": 1908
        },
        {
          "x": 12.46,
          "y": 1888
        },
        {
          "x": 12.52,
          "y": 1902
        },
        {
          "x": 12.53,
          "y": 1908
        },
        {
          "x": 12.54,
          "y": 1893
        },
        {
          "x": 12.54,
          "y": 1884
        },
        {
          "x": 12.57,
          "y": 1895
        },
        {
          "x": 12.62,
          "y": 1891
        },
        {
          "x": 12.63,
          "y": 1893
        },
        {
          "x": 12.66,
          "y": 1891
        },
        {
          "x": 12.67,
          "y": 1889
        },
        {
          "x": 12.7,
          "y": 1878
        },
        {
          "x": 12.71,
          "y": 1868
        },
        {
          "x": 12.73,
          "y": 1878
        },
        {
          "x": 12.74,
          "y": 1896
        },
        {
          "x": 12.75,
          "y": 1871
        },
        {
          "x": 12.77,
          "y": 1896
        },
        {
          "x": 12.78,
          "y": 1883
        },
        {
          "x": 12.79,
          "y": 1868
        },
        {
          "x": 12.8,
          "y": 1874
        }
      ],
      "efficiency": 151.5,
      "bestEfficiency": 158,
      "peak": 1909,
      "sweetSpotPower": 12.1
    }
  ],
  "mobileGpuCurves": [
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "points": [
        {
          "x": 0.86,
          "y": 1694
        },
        {
          "x": 0.95,
          "y": 1843
        },
        {
          "x": 1.09,
          "y": 2058
        },
        {
          "x": 1.19,
          "y": 2196
        },
        {
          "x": 1.33,
          "y": 2393
        },
        {
          "x": 1.42,
          "y": 2519
        },
        {
          "x": 1.52,
          "y": 2641
        },
        {
          "x": 1.66,
          "y": 2816
        },
        {
          "x": 1.75,
          "y": 2928
        },
        {
          "x": 1.89,
          "y": 3089
        },
        {
          "x": 1.99,
          "y": 3192
        },
        {
          "x": 2.13,
          "y": 3339
        },
        {
          "x": 2.22,
          "y": 3433
        },
        {
          "x": 2.32,
          "y": 3524
        },
        {
          "x": 2.46,
          "y": 3655
        },
        {
          "x": 2.55,
          "y": 3739
        },
        {
          "x": 2.7,
          "y": 3859
        },
        {
          "x": 2.79,
          "y": 3936
        },
        {
          "x": 2.89,
          "y": 4010
        },
        {
          "x": 3.03,
          "y": 4116
        },
        {
          "x": 3.12,
          "y": 4184
        },
        {
          "x": 3.26,
          "y": 4282
        },
        {
          "x": 3.36,
          "y": 4344
        },
        {
          "x": 3.5,
          "y": 4434
        },
        {
          "x": 3.59,
          "y": 4491
        },
        {
          "x": 3.69,
          "y": 4547
        },
        {
          "x": 3.83,
          "y": 4626
        },
        {
          "x": 3.92,
          "y": 4677
        },
        {
          "x": 4.07,
          "y": 4750
        },
        {
          "x": 4.16,
          "y": 4797
        },
        {
          "x": 4.25,
          "y": 4842
        },
        {
          "x": 4.4,
          "y": 4906
        },
        {
          "x": 4.49,
          "y": 4948
        },
        {
          "x": 4.63,
          "y": 5007
        },
        {
          "x": 4.73,
          "y": 5045
        },
        {
          "x": 4.87,
          "y": 5100
        },
        {
          "x": 4.96,
          "y": 5135
        },
        {
          "x": 5.06,
          "y": 5168
        },
        {
          "x": 5.2,
          "y": 5217
        },
        {
          "x": 5.29,
          "y": 5247
        },
        {
          "x": 5.44,
          "y": 5292
        },
        {
          "x": 5.53,
          "y": 5320
        }
      ],
      "efficiency": 1325.3,
      "bestEfficiency": 1835.5,
      "peak": 5320,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "苹果",
      "model": "A19",
      "points": [
        {
          "x": 1.12,
          "y": 1846
        },
        {
          "x": 1.19,
          "y": 1914
        },
        {
          "x": 1.29,
          "y": 2014
        },
        {
          "x": 1.36,
          "y": 2078
        },
        {
          "x": 1.46,
          "y": 2172
        },
        {
          "x": 1.53,
          "y": 2233
        },
        {
          "x": 1.6,
          "y": 2293
        },
        {
          "x": 1.71,
          "y": 2380
        },
        {
          "x": 1.78,
          "y": 2436
        },
        {
          "x": 1.88,
          "y": 2518
        },
        {
          "x": 1.95,
          "y": 2571
        },
        {
          "x": 2.06,
          "y": 2649
        },
        {
          "x": 2.13,
          "y": 2699
        },
        {
          "x": 2.2,
          "y": 2748
        },
        {
          "x": 2.3,
          "y": 2820
        },
        {
          "x": 2.37,
          "y": 2866
        },
        {
          "x": 2.48,
          "y": 2934
        },
        {
          "x": 2.55,
          "y": 2978
        },
        {
          "x": 2.62,
          "y": 3020
        },
        {
          "x": 2.72,
          "y": 3083
        },
        {
          "x": 2.79,
          "y": 3123
        },
        {
          "x": 2.89,
          "y": 3182
        },
        {
          "x": 2.96,
          "y": 3220
        },
        {
          "x": 3.07,
          "y": 3276
        },
        {
          "x": 3.14,
          "y": 3312
        },
        {
          "x": 3.21,
          "y": 3348
        },
        {
          "x": 3.31,
          "y": 3399
        },
        {
          "x": 3.38,
          "y": 3432
        },
        {
          "x": 3.49,
          "y": 3481
        },
        {
          "x": 3.56,
          "y": 3512
        },
        {
          "x": 3.63,
          "y": 3543
        },
        {
          "x": 3.73,
          "y": 3588
        },
        {
          "x": 3.8,
          "y": 3617
        },
        {
          "x": 3.91,
          "y": 3659
        },
        {
          "x": 3.98,
          "y": 3687
        },
        {
          "x": 4.08,
          "y": 3727
        },
        {
          "x": 4.15,
          "y": 3753
        },
        {
          "x": 4.22,
          "y": 3778
        },
        {
          "x": 4.32,
          "y": 3815
        },
        {
          "x": 4.39,
          "y": 3839
        },
        {
          "x": 4.5,
          "y": 3874
        },
        {
          "x": 4.57,
          "y": 3897
        }
      ],
      "efficiency": 1137.3,
      "bestEfficiency": 1596.2,
      "peak": 3897,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "points": [
        {
          "x": 1.27,
          "y": 2188
        },
        {
          "x": 1.37,
          "y": 2299
        },
        {
          "x": 1.53,
          "y": 2460
        },
        {
          "x": 1.64,
          "y": 2563
        },
        {
          "x": 1.8,
          "y": 2712
        },
        {
          "x": 1.91,
          "y": 2807
        },
        {
          "x": 2.02,
          "y": 2900
        },
        {
          "x": 2.18,
          "y": 3034
        },
        {
          "x": 2.29,
          "y": 3119
        },
        {
          "x": 2.45,
          "y": 3244
        },
        {
          "x": 2.55,
          "y": 3323
        },
        {
          "x": 2.71,
          "y": 3438
        },
        {
          "x": 2.82,
          "y": 3512
        },
        {
          "x": 2.93,
          "y": 3584
        },
        {
          "x": 3.09,
          "y": 3687
        },
        {
          "x": 3.2,
          "y": 3754
        },
        {
          "x": 3.36,
          "y": 3850
        },
        {
          "x": 3.46,
          "y": 3911
        },
        {
          "x": 3.57,
          "y": 3971
        },
        {
          "x": 3.73,
          "y": 4057
        },
        {
          "x": 3.84,
          "y": 4112
        },
        {
          "x": 4,
          "y": 4192
        },
        {
          "x": 4.11,
          "y": 4244
        },
        {
          "x": 4.27,
          "y": 4318
        },
        {
          "x": 4.38,
          "y": 4365
        },
        {
          "x": 4.48,
          "y": 4412
        },
        {
          "x": 4.64,
          "y": 4478
        },
        {
          "x": 4.75,
          "y": 4521
        },
        {
          "x": 4.91,
          "y": 4583
        },
        {
          "x": 5.02,
          "y": 4623
        },
        {
          "x": 5.13,
          "y": 4661
        },
        {
          "x": 5.29,
          "y": 4717
        },
        {
          "x": 5.39,
          "y": 4752
        },
        {
          "x": 5.55,
          "y": 4804
        },
        {
          "x": 5.66,
          "y": 4837
        },
        {
          "x": 5.82,
          "y": 4885
        },
        {
          "x": 5.93,
          "y": 4915
        },
        {
          "x": 6.04,
          "y": 4945
        },
        {
          "x": 6.2,
          "y": 4988
        },
        {
          "x": 6.31,
          "y": 5016
        },
        {
          "x": 6.47,
          "y": 5055
        },
        {
          "x": 6.57,
          "y": 5081
        }
      ],
      "efficiency": 1114.4,
      "bestEfficiency": 1727.4,
      "peak": 5081,
      "sweetSpotPower": 1.3
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "points": [
        {
          "x": 0.52,
          "y": 651
        },
        {
          "x": 0.64,
          "y": 885
        },
        {
          "x": 0.82,
          "y": 1211
        },
        {
          "x": 0.94,
          "y": 1414
        },
        {
          "x": 1.12,
          "y": 1698
        },
        {
          "x": 1.23,
          "y": 1874
        },
        {
          "x": 1.35,
          "y": 2041
        },
        {
          "x": 1.53,
          "y": 2275
        },
        {
          "x": 1.65,
          "y": 2420
        },
        {
          "x": 1.83,
          "y": 2623
        },
        {
          "x": 1.95,
          "y": 2750
        },
        {
          "x": 2.13,
          "y": 2927
        },
        {
          "x": 2.25,
          "y": 3037
        },
        {
          "x": 2.37,
          "y": 3140
        },
        {
          "x": 2.55,
          "y": 3286
        },
        {
          "x": 2.66,
          "y": 3376
        },
        {
          "x": 2.84,
          "y": 3503
        },
        {
          "x": 2.96,
          "y": 3582
        },
        {
          "x": 3.08,
          "y": 3656
        },
        {
          "x": 3.26,
          "y": 3760
        },
        {
          "x": 3.38,
          "y": 3825
        },
        {
          "x": 3.56,
          "y": 3916
        },
        {
          "x": 3.68,
          "y": 3972
        },
        {
          "x": 3.86,
          "y": 4051
        },
        {
          "x": 3.98,
          "y": 4100
        },
        {
          "x": 4.09,
          "y": 4146
        },
        {
          "x": 4.27,
          "y": 4211
        },
        {
          "x": 4.39,
          "y": 4251
        },
        {
          "x": 4.57,
          "y": 4308
        },
        {
          "x": 4.69,
          "y": 4343
        },
        {
          "x": 4.81,
          "y": 4376
        },
        {
          "x": 4.99,
          "y": 4422
        },
        {
          "x": 5.11,
          "y": 4451
        },
        {
          "x": 5.29,
          "y": 4491
        },
        {
          "x": 5.41,
          "y": 4517
        },
        {
          "x": 5.58,
          "y": 4552
        },
        {
          "x": 5.7,
          "y": 4573
        },
        {
          "x": 5.82,
          "y": 4594
        },
        {
          "x": 6,
          "y": 4623
        },
        {
          "x": 6.12,
          "y": 4641
        },
        {
          "x": 6.3,
          "y": 4666
        },
        {
          "x": 6.42,
          "y": 4682
        }
      ],
      "efficiency": 1086.2,
      "bestEfficiency": 1517.8,
      "peak": 4682,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "points": [
        {
          "x": 1.23,
          "y": 1957
        },
        {
          "x": 1.32,
          "y": 2052
        },
        {
          "x": 1.46,
          "y": 2189
        },
        {
          "x": 1.55,
          "y": 2277
        },
        {
          "x": 1.69,
          "y": 2404
        },
        {
          "x": 1.79,
          "y": 2487
        },
        {
          "x": 1.88,
          "y": 2567
        },
        {
          "x": 2.02,
          "y": 2682
        },
        {
          "x": 2.12,
          "y": 2757
        },
        {
          "x": 2.26,
          "y": 2865
        },
        {
          "x": 2.35,
          "y": 2934
        },
        {
          "x": 2.49,
          "y": 3035
        },
        {
          "x": 2.58,
          "y": 3100
        },
        {
          "x": 2.68,
          "y": 3163
        },
        {
          "x": 2.82,
          "y": 3254
        },
        {
          "x": 2.91,
          "y": 3312
        },
        {
          "x": 3.05,
          "y": 3397
        },
        {
          "x": 3.15,
          "y": 3452
        },
        {
          "x": 3.24,
          "y": 3505
        },
        {
          "x": 3.38,
          "y": 3581
        },
        {
          "x": 3.47,
          "y": 3631
        },
        {
          "x": 3.61,
          "y": 3702
        },
        {
          "x": 3.71,
          "y": 3748
        },
        {
          "x": 3.85,
          "y": 3814
        },
        {
          "x": 3.94,
          "y": 3857
        },
        {
          "x": 4.04,
          "y": 3899
        },
        {
          "x": 4.18,
          "y": 3959
        },
        {
          "x": 4.27,
          "y": 3997
        },
        {
          "x": 4.41,
          "y": 4053
        },
        {
          "x": 4.5,
          "y": 4089
        },
        {
          "x": 4.6,
          "y": 4124
        },
        {
          "x": 4.74,
          "y": 4174
        },
        {
          "x": 4.83,
          "y": 4206
        },
        {
          "x": 4.97,
          "y": 4253
        },
        {
          "x": 5.07,
          "y": 4283
        },
        {
          "x": 5.21,
          "y": 4327
        },
        {
          "x": 5.3,
          "y": 4355
        },
        {
          "x": 5.39,
          "y": 4382
        },
        {
          "x": 5.53,
          "y": 4421
        },
        {
          "x": 5.63,
          "y": 4446
        },
        {
          "x": 5.77,
          "y": 4483
        },
        {
          "x": 5.86,
          "y": 4506
        }
      ],
      "efficiency": 1078,
      "bestEfficiency": 1595.8,
      "peak": 4506,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "points": [
        {
          "x": 0.46,
          "y": 573
        },
        {
          "x": 0.53,
          "y": 671
        },
        {
          "x": 0.64,
          "y": 814
        },
        {
          "x": 0.72,
          "y": 908
        },
        {
          "x": 0.83,
          "y": 1045
        },
        {
          "x": 0.9,
          "y": 1133
        },
        {
          "x": 0.98,
          "y": 1220
        },
        {
          "x": 1.09,
          "y": 1347
        },
        {
          "x": 1.16,
          "y": 1428
        },
        {
          "x": 1.28,
          "y": 1547
        },
        {
          "x": 1.35,
          "y": 1623
        },
        {
          "x": 1.46,
          "y": 1733
        },
        {
          "x": 1.54,
          "y": 1803
        },
        {
          "x": 1.61,
          "y": 1872
        },
        {
          "x": 1.72,
          "y": 1970
        },
        {
          "x": 1.8,
          "y": 2033
        },
        {
          "x": 1.91,
          "y": 2123
        },
        {
          "x": 1.98,
          "y": 2181
        },
        {
          "x": 2.06,
          "y": 2236
        },
        {
          "x": 2.17,
          "y": 2315
        },
        {
          "x": 2.24,
          "y": 2365
        },
        {
          "x": 2.35,
          "y": 2437
        },
        {
          "x": 2.43,
          "y": 2482
        },
        {
          "x": 2.54,
          "y": 2547
        },
        {
          "x": 2.61,
          "y": 2588
        },
        {
          "x": 2.69,
          "y": 2627
        },
        {
          "x": 2.8,
          "y": 2683
        },
        {
          "x": 2.87,
          "y": 2718
        },
        {
          "x": 2.99,
          "y": 2768
        },
        {
          "x": 3.06,
          "y": 2799
        },
        {
          "x": 3.13,
          "y": 2829
        },
        {
          "x": 3.25,
          "y": 2871
        },
        {
          "x": 3.32,
          "y": 2898
        },
        {
          "x": 3.43,
          "y": 2935
        },
        {
          "x": 3.51,
          "y": 2959
        },
        {
          "x": 3.62,
          "y": 2992
        },
        {
          "x": 3.69,
          "y": 3013
        },
        {
          "x": 3.77,
          "y": 3033
        },
        {
          "x": 3.88,
          "y": 3061
        },
        {
          "x": 3.95,
          "y": 3079
        },
        {
          "x": 4.06,
          "y": 3104
        },
        {
          "x": 4.14,
          "y": 3119
        }
      ],
      "efficiency": 984.3,
      "bestEfficiency": 1222.3,
      "peak": 3119,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "points": [
        {
          "x": 0.67,
          "y": 704
        },
        {
          "x": 0.73,
          "y": 776
        },
        {
          "x": 0.82,
          "y": 880
        },
        {
          "x": 0.89,
          "y": 946
        },
        {
          "x": 0.98,
          "y": 1043
        },
        {
          "x": 1.04,
          "y": 1104
        },
        {
          "x": 1.1,
          "y": 1164
        },
        {
          "x": 1.19,
          "y": 1251
        },
        {
          "x": 1.26,
          "y": 1306
        },
        {
          "x": 1.35,
          "y": 1386
        },
        {
          "x": 1.41,
          "y": 1438
        },
        {
          "x": 1.5,
          "y": 1512
        },
        {
          "x": 1.56,
          "y": 1559
        },
        {
          "x": 1.62,
          "y": 1605
        },
        {
          "x": 1.72,
          "y": 1672
        },
        {
          "x": 1.78,
          "y": 1715
        },
        {
          "x": 1.87,
          "y": 1776
        },
        {
          "x": 1.93,
          "y": 1816
        },
        {
          "x": 1.99,
          "y": 1854
        },
        {
          "x": 2.09,
          "y": 1910
        },
        {
          "x": 2.15,
          "y": 1945
        },
        {
          "x": 2.24,
          "y": 1996
        },
        {
          "x": 2.3,
          "y": 2029
        },
        {
          "x": 2.39,
          "y": 2077
        },
        {
          "x": 2.45,
          "y": 2107
        },
        {
          "x": 2.52,
          "y": 2137
        },
        {
          "x": 2.61,
          "y": 2179
        },
        {
          "x": 2.67,
          "y": 2207
        },
        {
          "x": 2.76,
          "y": 2246
        },
        {
          "x": 2.82,
          "y": 2271
        },
        {
          "x": 2.89,
          "y": 2296
        },
        {
          "x": 2.98,
          "y": 2331
        },
        {
          "x": 3.04,
          "y": 2354
        },
        {
          "x": 3.13,
          "y": 2387
        },
        {
          "x": 3.19,
          "y": 2408
        },
        {
          "x": 3.29,
          "y": 2438
        },
        {
          "x": 3.35,
          "y": 2458
        },
        {
          "x": 3.41,
          "y": 2477
        },
        {
          "x": 3.5,
          "y": 2504
        },
        {
          "x": 3.56,
          "y": 2521
        },
        {
          "x": 3.65,
          "y": 2546
        },
        {
          "x": 3.72,
          "y": 2563
        }
      ],
      "efficiency": 860.9,
      "bestEfficiency": 1044.1,
      "peak": 2563,
      "sweetSpotPower": 1.2
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "points": [
        {
          "x": 0.61,
          "y": 616
        },
        {
          "x": 0.73,
          "y": 776
        },
        {
          "x": 0.92,
          "y": 1004
        },
        {
          "x": 1.05,
          "y": 1149
        },
        {
          "x": 1.24,
          "y": 1356
        },
        {
          "x": 1.37,
          "y": 1486
        },
        {
          "x": 1.49,
          "y": 1612
        },
        {
          "x": 1.68,
          "y": 1791
        },
        {
          "x": 1.81,
          "y": 1904
        },
        {
          "x": 2,
          "y": 2065
        },
        {
          "x": 2.12,
          "y": 2167
        },
        {
          "x": 2.31,
          "y": 2312
        },
        {
          "x": 2.44,
          "y": 2404
        },
        {
          "x": 2.56,
          "y": 2491
        },
        {
          "x": 2.75,
          "y": 2616
        },
        {
          "x": 2.88,
          "y": 2695
        },
        {
          "x": 3.07,
          "y": 2808
        },
        {
          "x": 3.19,
          "y": 2879
        },
        {
          "x": 3.32,
          "y": 2947
        },
        {
          "x": 3.51,
          "y": 3043
        },
        {
          "x": 3.63,
          "y": 3104
        },
        {
          "x": 3.82,
          "y": 3191
        },
        {
          "x": 3.95,
          "y": 3246
        },
        {
          "x": 4.14,
          "y": 3324
        },
        {
          "x": 4.26,
          "y": 3373
        },
        {
          "x": 4.39,
          "y": 3420
        },
        {
          "x": 4.58,
          "y": 3486
        },
        {
          "x": 4.71,
          "y": 3528
        },
        {
          "x": 4.89,
          "y": 3588
        },
        {
          "x": 5.02,
          "y": 3626
        },
        {
          "x": 5.15,
          "y": 3662
        },
        {
          "x": 5.34,
          "y": 3713
        },
        {
          "x": 5.46,
          "y": 3746
        },
        {
          "x": 5.65,
          "y": 3791
        },
        {
          "x": 5.78,
          "y": 3820
        },
        {
          "x": 5.97,
          "y": 3861
        },
        {
          "x": 6.09,
          "y": 3887
        },
        {
          "x": 6.22,
          "y": 3912
        },
        {
          "x": 6.41,
          "y": 3947
        },
        {
          "x": 6.53,
          "y": 3969
        },
        {
          "x": 6.72,
          "y": 4001
        },
        {
          "x": 6.85,
          "y": 4020
        }
      ],
      "efficiency": 814.3,
      "bestEfficiency": 1080.8,
      "peak": 4020,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "points": [
        {
          "x": 5.22,
          "y": 3178
        },
        {
          "x": 5.25,
          "y": 3264
        },
        {
          "x": 5.27,
          "y": 3178
        },
        {
          "x": 5.29,
          "y": 3264
        },
        {
          "x": 5.32,
          "y": 3201
        },
        {
          "x": 5.32,
          "y": 3249
        },
        {
          "x": 5.32,
          "y": 3183
        },
        {
          "x": 5.32,
          "y": 3203
        },
        {
          "x": 5.33,
          "y": 3210
        },
        {
          "x": 5.33,
          "y": 3247
        },
        {
          "x": 5.33,
          "y": 3231
        },
        {
          "x": 5.33,
          "y": 3229
        },
        {
          "x": 5.33,
          "y": 3177
        },
        {
          "x": 5.33,
          "y": 3228
        },
        {
          "x": 5.34,
          "y": 3216
        },
        {
          "x": 5.34,
          "y": 3214
        },
        {
          "x": 5.34,
          "y": 3234
        },
        {
          "x": 5.34,
          "y": 3245
        },
        {
          "x": 5.35,
          "y": 3198
        },
        {
          "x": 5.35,
          "y": 3226
        },
        {
          "x": 5.35,
          "y": 3189
        },
        {
          "x": 5.35,
          "y": 3209
        },
        {
          "x": 5.38,
          "y": 3264
        },
        {
          "x": 5.39,
          "y": 3223
        },
        {
          "x": 5.41,
          "y": 3252
        },
        {
          "x": 5.41,
          "y": 3264
        },
        {
          "x": 5.42,
          "y": 3233
        },
        {
          "x": 5.42,
          "y": 3215
        },
        {
          "x": 5.43,
          "y": 3238
        },
        {
          "x": 5.45,
          "y": 3229
        },
        {
          "x": 5.45,
          "y": 3234
        },
        {
          "x": 5.46,
          "y": 3229
        },
        {
          "x": 5.46,
          "y": 3225
        },
        {
          "x": 5.47,
          "y": 3204
        },
        {
          "x": 5.48,
          "y": 3184
        },
        {
          "x": 5.48,
          "y": 3204
        },
        {
          "x": 5.49,
          "y": 3240
        },
        {
          "x": 5.49,
          "y": 3189
        },
        {
          "x": 5.5,
          "y": 3240
        },
        {
          "x": 5.5,
          "y": 3214
        },
        {
          "x": 5.51,
          "y": 3184
        },
        {
          "x": 5.51,
          "y": 3195
        }
      ],
      "efficiency": 598.3,
      "bestEfficiency": 622,
      "peak": 3265,
      "sweetSpotPower": 5.2
    }
  ],
  "laptopGpuCurves": [
    {
      "brand": "NVIDIA",
      "model": "RTX 5090 Laptop",
      "points": [
        {
          "x": 49.9,
          "y": 9102
        },
        {
          "x": 53.2,
          "y": 10036
        },
        {
          "x": 56.6,
          "y": 10954
        },
        {
          "x": 58.2,
          "y": 11391
        },
        {
          "x": 61.6,
          "y": 12317
        },
        {
          "x": 64.9,
          "y": 13275
        },
        {
          "x": 68.3,
          "y": 14159
        },
        {
          "x": 71.6,
          "y": 15016
        },
        {
          "x": 74.9,
          "y": 15845
        },
        {
          "x": 76.6,
          "y": 16228
        },
        {
          "x": 79.9,
          "y": 16888
        },
        {
          "x": 83.3,
          "y": 17310
        },
        {
          "x": 86.6,
          "y": 17796
        },
        {
          "x": 89.9,
          "y": 18347
        },
        {
          "x": 93.3,
          "y": 18731
        },
        {
          "x": 94.9,
          "y": 18915
        },
        {
          "x": 98.3,
          "y": 19280
        },
        {
          "x": 101.6,
          "y": 19621
        },
        {
          "x": 104.9,
          "y": 19938
        },
        {
          "x": 108.3,
          "y": 20241
        },
        {
          "x": 111.6,
          "y": 20533
        },
        {
          "x": 113.3,
          "y": 20677
        },
        {
          "x": 116.6,
          "y": 20951
        },
        {
          "x": 119.9,
          "y": 21209
        },
        {
          "x": 123.3,
          "y": 21477
        },
        {
          "x": 126.6,
          "y": 21707
        },
        {
          "x": 129.9,
          "y": 21898
        },
        {
          "x": 131.6,
          "y": 22038
        },
        {
          "x": 134.9,
          "y": 22434
        },
        {
          "x": 138.3,
          "y": 22688
        },
        {
          "x": 141.6,
          "y": 22983
        },
        {
          "x": 144.9,
          "y": 23318
        },
        {
          "x": 148.3,
          "y": 23553
        },
        {
          "x": 149.9,
          "y": 23645
        },
        {
          "x": 153.3,
          "y": 23773
        },
        {
          "x": 156.6,
          "y": 23961
        },
        {
          "x": 159.9,
          "y": 24208
        },
        {
          "x": 163.3,
          "y": 24517
        },
        {
          "x": 166.6,
          "y": 24752
        },
        {
          "x": 168.3,
          "y": 24812
        },
        {
          "x": 171.6,
          "y": 25013
        },
        {
          "x": 174.9,
          "y": 25237
        }
      ],
      "efficiency": 180.3,
      "bestEfficiency": 212.2,
      "peak": 25237,
      "sweetSpotPower": 78.3
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070 Laptop",
      "points": [
        {
          "x": 40,
          "y": 8795
        },
        {
          "x": 41.7,
          "y": 9059
        },
        {
          "x": 43.4,
          "y": 9357
        },
        {
          "x": 45,
          "y": 9586
        },
        {
          "x": 46.7,
          "y": 9816
        },
        {
          "x": 48.3,
          "y": 9989
        },
        {
          "x": 51.7,
          "y": 10353
        },
        {
          "x": 53.3,
          "y": 10492
        },
        {
          "x": 55,
          "y": 10680
        },
        {
          "x": 56.7,
          "y": 10868
        },
        {
          "x": 58.3,
          "y": 11127
        },
        {
          "x": 60,
          "y": 11300
        },
        {
          "x": 61.6,
          "y": 11472
        },
        {
          "x": 63.3,
          "y": 11566
        },
        {
          "x": 65,
          "y": 11715
        },
        {
          "x": 66.6,
          "y": 11865
        },
        {
          "x": 70,
          "y": 12195
        },
        {
          "x": 71.6,
          "y": 12365
        },
        {
          "x": 73.3,
          "y": 12567
        },
        {
          "x": 74.9,
          "y": 12734
        },
        {
          "x": 76.6,
          "y": 12901
        },
        {
          "x": 78.3,
          "y": 13067
        },
        {
          "x": 79.9,
          "y": 13198
        },
        {
          "x": 81.6,
          "y": 13328
        },
        {
          "x": 83.3,
          "y": 13417
        },
        {
          "x": 84.9,
          "y": 13518
        },
        {
          "x": 88.2,
          "y": 13723
        },
        {
          "x": 89.9,
          "y": 13804
        },
        {
          "x": 91.6,
          "y": 13886
        },
        {
          "x": 93.2,
          "y": 13945
        },
        {
          "x": 94.9,
          "y": 14006
        },
        {
          "x": 96.6,
          "y": 14067
        },
        {
          "x": 98.2,
          "y": 14117
        },
        {
          "x": 99.9,
          "y": 14170
        },
        {
          "x": 101.5,
          "y": 14223
        },
        {
          "x": 103.2,
          "y": 14264
        },
        {
          "x": 106.5,
          "y": 14385
        },
        {
          "x": 108.2,
          "y": 14472
        },
        {
          "x": 109.9,
          "y": 14533
        },
        {
          "x": 111.5,
          "y": 14594
        },
        {
          "x": 113.2,
          "y": 14639
        },
        {
          "x": 114.9,
          "y": 14692
        }
      ],
      "efficiency": 169,
      "bestEfficiency": 219.7,
      "peak": 14692,
      "sweetSpotPower": 40
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5080 Laptop",
      "points": [
        {
          "x": 49.9,
          "y": 8979
        },
        {
          "x": 53.2,
          "y": 9960
        },
        {
          "x": 56.6,
          "y": 10914
        },
        {
          "x": 58.2,
          "y": 11395
        },
        {
          "x": 61.6,
          "y": 12288
        },
        {
          "x": 64.9,
          "y": 13114
        },
        {
          "x": 68.3,
          "y": 13945
        },
        {
          "x": 71.6,
          "y": 14532
        },
        {
          "x": 74.9,
          "y": 14875
        },
        {
          "x": 76.6,
          "y": 15092
        },
        {
          "x": 79.9,
          "y": 15539
        },
        {
          "x": 83.3,
          "y": 15961
        },
        {
          "x": 86.6,
          "y": 16289
        },
        {
          "x": 89.9,
          "y": 16524
        },
        {
          "x": 93.3,
          "y": 16864
        },
        {
          "x": 94.9,
          "y": 17012
        },
        {
          "x": 98.3,
          "y": 17276
        },
        {
          "x": 101.6,
          "y": 17547
        },
        {
          "x": 104.9,
          "y": 17823
        },
        {
          "x": 108.3,
          "y": 18063
        },
        {
          "x": 111.6,
          "y": 18305
        },
        {
          "x": 113.3,
          "y": 18426
        },
        {
          "x": 116.6,
          "y": 18666
        },
        {
          "x": 119.9,
          "y": 18902
        },
        {
          "x": 123.3,
          "y": 19227
        },
        {
          "x": 126.6,
          "y": 19433
        },
        {
          "x": 129.9,
          "y": 19521
        },
        {
          "x": 131.6,
          "y": 19614
        },
        {
          "x": 134.9,
          "y": 19890
        },
        {
          "x": 138.3,
          "y": 20170
        },
        {
          "x": 141.6,
          "y": 20434
        },
        {
          "x": 144.9,
          "y": 20681
        },
        {
          "x": 148.3,
          "y": 21126
        },
        {
          "x": 149.9,
          "y": 21301
        },
        {
          "x": 153.3,
          "y": 21599
        },
        {
          "x": 156.6,
          "y": 21854
        },
        {
          "x": 159.9,
          "y": 22066
        },
        {
          "x": 163.3,
          "y": 22240
        },
        {
          "x": 166.6,
          "y": 22450
        },
        {
          "x": 168.3,
          "y": 22608
        },
        {
          "x": 171.6,
          "y": 22787
        },
        {
          "x": 174.9,
          "y": 22883
        }
      ],
      "efficiency": 165.8,
      "bestEfficiency": 204.3,
      "peak": 22883,
      "sweetSpotPower": 68.3
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070 Ti Laptop",
      "points": [
        {
          "x": 40,
          "y": 7157
        },
        {
          "x": 41.7,
          "y": 7608
        },
        {
          "x": 45,
          "y": 8510
        },
        {
          "x": 46.7,
          "y": 8949
        },
        {
          "x": 50,
          "y": 9790
        },
        {
          "x": 51.7,
          "y": 10202
        },
        {
          "x": 55,
          "y": 10982
        },
        {
          "x": 56.7,
          "y": 11341
        },
        {
          "x": 60,
          "y": 11945
        },
        {
          "x": 61.7,
          "y": 12202
        },
        {
          "x": 65,
          "y": 12527
        },
        {
          "x": 66.6,
          "y": 12716
        },
        {
          "x": 70,
          "y": 13076
        },
        {
          "x": 71.6,
          "y": 13244
        },
        {
          "x": 73.3,
          "y": 13402
        },
        {
          "x": 76.6,
          "y": 13678
        },
        {
          "x": 78.3,
          "y": 13772
        },
        {
          "x": 81.6,
          "y": 14034
        },
        {
          "x": 83.3,
          "y": 14186
        },
        {
          "x": 86.6,
          "y": 14469
        },
        {
          "x": 88.3,
          "y": 14610
        },
        {
          "x": 91.6,
          "y": 14894
        },
        {
          "x": 93.3,
          "y": 15020
        },
        {
          "x": 96.6,
          "y": 15343
        },
        {
          "x": 98.3,
          "y": 15580
        },
        {
          "x": 101.6,
          "y": 15867
        },
        {
          "x": 103.3,
          "y": 15931
        },
        {
          "x": 106.6,
          "y": 16155
        },
        {
          "x": 108.2,
          "y": 16277
        },
        {
          "x": 109.9,
          "y": 16395
        },
        {
          "x": 113.2,
          "y": 16642
        },
        {
          "x": 114.9,
          "y": 16751
        },
        {
          "x": 118.2,
          "y": 16946
        },
        {
          "x": 119.9,
          "y": 17050
        },
        {
          "x": 123.2,
          "y": 17286
        },
        {
          "x": 124.9,
          "y": 17374
        },
        {
          "x": 128.2,
          "y": 17510
        },
        {
          "x": 129.9,
          "y": 17578
        },
        {
          "x": 133.2,
          "y": 17707
        },
        {
          "x": 134.9,
          "y": 17782
        },
        {
          "x": 138.2,
          "y": 17947
        },
        {
          "x": 139.9,
          "y": 18030
        }
      ],
      "efficiency": 165.6,
      "bestEfficiency": 200.4,
      "peak": 18030,
      "sweetSpotPower": 58.3
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4090 Laptop",
      "points": [
        {
          "x": 74.9,
          "y": 14999
        },
        {
          "x": 80,
          "y": 15649
        },
        {
          "x": 85,
          "y": 15506
        },
        {
          "x": 90,
          "y": 15629
        },
        {
          "x": 94.9,
          "y": 16345
        },
        {
          "x": 99.9,
          "y": 16919
        },
        {
          "x": 105,
          "y": 17451
        },
        {
          "x": 114.9,
          "y": 18536
        },
        {
          "x": 124.9,
          "y": 19376
        },
        {
          "x": 130,
          "y": 19724
        },
        {
          "x": 139.9,
          "y": 20482
        },
        {
          "x": 149.9,
          "y": 21199
        },
        {
          "x": 164.9,
          "y": 22325
        },
        {
          "x": 174.9,
          "y": 22862
        }
      ],
      "efficiency": 163,
      "bestEfficiency": 200.2,
      "peak": 22862,
      "sweetSpotPower": 74.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060 Laptop",
      "points": [
        {
          "x": 40,
          "y": 7935
        },
        {
          "x": 41.7,
          "y": 8117
        },
        {
          "x": 43.4,
          "y": 8313
        },
        {
          "x": 45,
          "y": 8482
        },
        {
          "x": 46.7,
          "y": 8651
        },
        {
          "x": 48.3,
          "y": 8784
        },
        {
          "x": 51.7,
          "y": 9111
        },
        {
          "x": 53.3,
          "y": 9277
        },
        {
          "x": 55,
          "y": 9464
        },
        {
          "x": 56.7,
          "y": 9650
        },
        {
          "x": 58.3,
          "y": 9883
        },
        {
          "x": 60,
          "y": 10065
        },
        {
          "x": 61.6,
          "y": 10247
        },
        {
          "x": 63.3,
          "y": 10420
        },
        {
          "x": 65,
          "y": 10558
        },
        {
          "x": 66.6,
          "y": 10696
        },
        {
          "x": 70,
          "y": 10891
        },
        {
          "x": 71.6,
          "y": 10993
        },
        {
          "x": 73.3,
          "y": 11082
        },
        {
          "x": 74.9,
          "y": 11166
        },
        {
          "x": 76.6,
          "y": 11250
        },
        {
          "x": 78.3,
          "y": 11315
        },
        {
          "x": 79.9,
          "y": 11396
        },
        {
          "x": 81.6,
          "y": 11477
        },
        {
          "x": 83.3,
          "y": 11584
        },
        {
          "x": 84.9,
          "y": 11652
        },
        {
          "x": 88.2,
          "y": 11748
        },
        {
          "x": 89.9,
          "y": 11803
        },
        {
          "x": 91.6,
          "y": 11858
        },
        {
          "x": 93.2,
          "y": 11933
        },
        {
          "x": 94.9,
          "y": 11984
        },
        {
          "x": 96.6,
          "y": 12035
        },
        {
          "x": 98.2,
          "y": 12067
        },
        {
          "x": 99.9,
          "y": 12110
        },
        {
          "x": 101.5,
          "y": 12153
        },
        {
          "x": 103.2,
          "y": 12201
        },
        {
          "x": 106.5,
          "y": 12284
        },
        {
          "x": 108.2,
          "y": 12321
        },
        {
          "x": 109.9,
          "y": 12360
        },
        {
          "x": 111.5,
          "y": 12400
        },
        {
          "x": 113.2,
          "y": 12441
        },
        {
          "x": 114.9,
          "y": 12480
        }
      ],
      "efficiency": 147.8,
      "bestEfficiency": 198.2,
      "peak": 12480,
      "sweetSpotPower": 40
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4080 Laptop",
      "points": [
        {
          "x": 60,
          "y": 11252
        },
        {
          "x": 65,
          "y": 11984
        },
        {
          "x": 74.9,
          "y": 12864
        },
        {
          "x": 80,
          "y": 13519
        },
        {
          "x": 85,
          "y": 13581
        },
        {
          "x": 90,
          "y": 13827
        },
        {
          "x": 94.9,
          "y": 14441
        },
        {
          "x": 99.9,
          "y": 14830
        },
        {
          "x": 105,
          "y": 15240
        },
        {
          "x": 114.9,
          "y": 15956
        },
        {
          "x": 124.9,
          "y": 16775
        },
        {
          "x": 130,
          "y": 17144
        },
        {
          "x": 139.9,
          "y": 17738
        },
        {
          "x": 149.9,
          "y": 18209
        },
        {
          "x": 164.9,
          "y": 18803
        },
        {
          "x": 174.9,
          "y": 19176
        }
      ],
      "efficiency": 146.8,
      "bestEfficiency": 187.6,
      "peak": 19176,
      "sweetSpotPower": 60
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Laptop",
      "points": [
        {
          "x": 35,
          "y": 6952
        },
        {
          "x": 40,
          "y": 7704
        },
        {
          "x": 44.9,
          "y": 8298
        },
        {
          "x": 49.9,
          "y": 8871
        },
        {
          "x": 55,
          "y": 9301
        },
        {
          "x": 60,
          "y": 9670
        },
        {
          "x": 65,
          "y": 10038
        },
        {
          "x": 69.9,
          "y": 10407
        },
        {
          "x": 74.9,
          "y": 10735
        },
        {
          "x": 80,
          "y": 11124
        },
        {
          "x": 85,
          "y": 11410
        },
        {
          "x": 90,
          "y": 11717
        },
        {
          "x": 94.9,
          "y": 11881
        },
        {
          "x": 99.9,
          "y": 12107
        },
        {
          "x": 105,
          "y": 12270
        },
        {
          "x": 110,
          "y": 12414
        },
        {
          "x": 114.9,
          "y": 12618
        },
        {
          "x": 119.9,
          "y": 12762
        },
        {
          "x": 124.9,
          "y": 12885
        },
        {
          "x": 130,
          "y": 12987
        },
        {
          "x": 135,
          "y": 13008
        },
        {
          "x": 139.9,
          "y": 13054
        }
      ],
      "efficiency": 137.2,
      "bestEfficiency": 198.7,
      "peak": 13054,
      "sweetSpotPower": 35
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060 Laptop",
      "points": [
        {
          "x": 35,
          "y": 6317
        },
        {
          "x": 44.9,
          "y": 7479
        },
        {
          "x": 49.9,
          "y": 7888
        },
        {
          "x": 55,
          "y": 8359
        },
        {
          "x": 60,
          "y": 8789
        },
        {
          "x": 65,
          "y": 9035
        },
        {
          "x": 74.9,
          "y": 9608
        },
        {
          "x": 80,
          "y": 9813
        },
        {
          "x": 90,
          "y": 10202
        },
        {
          "x": 94.9,
          "y": 10346
        },
        {
          "x": 99.9,
          "y": 10468
        },
        {
          "x": 105,
          "y": 10530
        },
        {
          "x": 110,
          "y": 10535
        }
      ],
      "efficiency": 132.1,
      "bestEfficiency": 180.6,
      "peak": 10535,
      "sweetSpotPower": 35
    },
    {
      "brand": "AMD",
      "model": "RX 6850M XT",
      "points": [
        {
          "x": 177.1,
          "y": 12533
        },
        {
          "x": 177.9,
          "y": 12533
        },
        {
          "x": 178.2,
          "y": 12443
        },
        {
          "x": 178.6,
          "y": 12403
        },
        {
          "x": 178.9,
          "y": 12294
        },
        {
          "x": 180.3,
          "y": 12417
        },
        {
          "x": 182.2,
          "y": 12399
        },
        {
          "x": 182.6,
          "y": 12300
        },
        {
          "x": 182.9,
          "y": 12399
        },
        {
          "x": 183,
          "y": 12339
        },
        {
          "x": 183.1,
          "y": 12448
        },
        {
          "x": 183.3,
          "y": 12362
        },
        {
          "x": 183.6,
          "y": 12432
        },
        {
          "x": 183.8,
          "y": 12355
        },
        {
          "x": 184,
          "y": 12400
        },
        {
          "x": 184.1,
          "y": 12516
        },
        {
          "x": 184.4,
          "y": 12292
        },
        {
          "x": 184.5,
          "y": 12463
        },
        {
          "x": 184.5,
          "y": 12397
        },
        {
          "x": 184.7,
          "y": 12339
        },
        {
          "x": 184.8,
          "y": 12492
        },
        {
          "x": 184.8,
          "y": 12538
        },
        {
          "x": 184.9,
          "y": 12353
        },
        {
          "x": 185.1,
          "y": 12424
        },
        {
          "x": 185.3,
          "y": 12444
        },
        {
          "x": 185.5,
          "y": 12336
        },
        {
          "x": 186,
          "y": 12311
        },
        {
          "x": 186.3,
          "y": 12346
        },
        {
          "x": 186.5,
          "y": 12339
        },
        {
          "x": 186.7,
          "y": 12393
        },
        {
          "x": 186.9,
          "y": 12448
        },
        {
          "x": 187.2,
          "y": 12328
        },
        {
          "x": 187.6,
          "y": 12454
        },
        {
          "x": 188.2,
          "y": 12389
        },
        {
          "x": 188.3,
          "y": 12487
        },
        {
          "x": 188.5,
          "y": 12487
        },
        {
          "x": 188.7,
          "y": 12289
        },
        {
          "x": 189.1,
          "y": 12342
        },
        {
          "x": 190.6,
          "y": 12359
        },
        {
          "x": 192.8,
          "y": 12533
        },
        {
          "x": 194.9,
          "y": 12533
        },
        {
          "x": 196.8,
          "y": 12484
        }
      ],
      "efficiency": 67.1,
      "bestEfficiency": 70.8,
      "peak": 12538,
      "sweetSpotPower": 177.1
    },
    {
      "brand": "AMD",
      "model": "RX 6800M",
      "points": [
        {
          "x": 176.1,
          "y": 11699
        },
        {
          "x": 176.9,
          "y": 11541
        },
        {
          "x": 177.2,
          "y": 11696
        },
        {
          "x": 177.5,
          "y": 11559
        },
        {
          "x": 177.8,
          "y": 11620
        },
        {
          "x": 178.6,
          "y": 11699
        },
        {
          "x": 181.2,
          "y": 11523
        },
        {
          "x": 181.4,
          "y": 11483
        },
        {
          "x": 181.7,
          "y": 11527
        },
        {
          "x": 181.9,
          "y": 11505
        },
        {
          "x": 182,
          "y": 11613
        },
        {
          "x": 182.2,
          "y": 11565
        },
        {
          "x": 182.3,
          "y": 11546
        },
        {
          "x": 182.6,
          "y": 11482
        },
        {
          "x": 182.8,
          "y": 11521
        },
        {
          "x": 183,
          "y": 11651
        },
        {
          "x": 183.1,
          "y": 11601
        },
        {
          "x": 183.3,
          "y": 11695
        },
        {
          "x": 183.5,
          "y": 11642
        },
        {
          "x": 183.5,
          "y": 11652
        },
        {
          "x": 183.6,
          "y": 11658
        },
        {
          "x": 183.7,
          "y": 11704
        },
        {
          "x": 183.8,
          "y": 11656
        },
        {
          "x": 183.9,
          "y": 11623
        },
        {
          "x": 184,
          "y": 11535
        },
        {
          "x": 184.2,
          "y": 11595
        },
        {
          "x": 184.4,
          "y": 11662
        },
        {
          "x": 184.5,
          "y": 11556
        },
        {
          "x": 184.8,
          "y": 11651
        },
        {
          "x": 185.3,
          "y": 11455
        },
        {
          "x": 185.5,
          "y": 11506
        },
        {
          "x": 185.6,
          "y": 11653
        },
        {
          "x": 185.8,
          "y": 11455
        },
        {
          "x": 186.3,
          "y": 11508
        },
        {
          "x": 186.7,
          "y": 11651
        },
        {
          "x": 187.2,
          "y": 11455
        },
        {
          "x": 187.3,
          "y": 11506
        },
        {
          "x": 187.5,
          "y": 11653
        },
        {
          "x": 187.7,
          "y": 11455
        },
        {
          "x": 188.1,
          "y": 11651
        },
        {
          "x": 189.1,
          "y": 11459
        },
        {
          "x": 190.8,
          "y": 11459
        }
      ],
      "efficiency": 63.1,
      "bestEfficiency": 66.4,
      "peak": 11704,
      "sweetSpotPower": 176.1
    }
  ]
} as const;
