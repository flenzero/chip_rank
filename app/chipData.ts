export type RankingItem = {
  brand: string;
  model: string;
  score: number;
  unit: string;
  extra?: number;
  stability?: number;
  specs?: Readonly<Record<string, string>>;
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Elite Gen 5",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,942,923",
        "Geekbench 6": "3640 / 11033",
        "CPU 组成": "8(2+6)",
        "核心频率": "4610 MHz",
        "GPU": "Adreno 840",
        "综合评分": "97",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "score": 296.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A19 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "2,568,709",
        "Geekbench 6": "3970 / 10558",
        "CPU 组成": "6(2+4)",
        "核心频率": "4260 MHz",
        "GPU": "Apple A19 Pro GPU",
        "综合评分": "93",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A19",
      "score": 278,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A19 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "2,568,709",
        "Geekbench 6": "3970 / 10558",
        "CPU 组成": "6(2+4)",
        "核心频率": "4260 MHz",
        "GPU": "Apple A19 Pro GPU",
        "综合评分": "93",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "score": 267.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9500",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "3,485,039",
        "Geekbench 6": "3228 / 9553",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "4210 MHz",
        "GPU": "Mali-G1 Ultra MP12",
        "综合评分": "96",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 249.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Elite (Gen 4)",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,119,308",
        "Geekbench 6": "3041 / 9494",
        "CPU 组成": "8(2+6)",
        "核心频率": "4320 MHz",
        "GPU": "Adreno 830",
        "综合评分": "90",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 241.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 240.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 5",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,068,952",
        "Geekbench 6": "2903 / 9602",
        "CPU 组成": "8(2+6)",
        "核心频率": "3800 MHz",
        "GPU": "Adreno 829",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 236.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "Xring O1",
        "厂商": "Xiaomi (小米)",
        "AnTuTu 11": "2,998,904",
        "Geekbench 6": "2746 / 8431",
        "CPU 组成": "10(2+4+2+2)",
        "核心频率": "3900 MHz",
        "GPU": "Mali-G925 MP16",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 228.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,820,364",
        "Geekbench 6": "2797 / 8767",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3620 MHz",
        "GPU": "Mali-G925 MP12",
        "综合评分": "88",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,415,558",
        "Geekbench 6": "2142 / 7125",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP12",
        "综合评分": "78",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 202.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A17 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,452,754",
        "Geekbench 6": "2972 / 7397",
        "CPU 组成": "6(2+4)",
        "核心频率": "3780 MHz",
        "GPU": "Apple A17 GPU",
        "综合评分": "76",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 196.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "2,342,433",
        "Geekbench 6": "2205 / 7192",
        "CPU 组成": "8(1+3+2+2)",
        "核心频率": "3300 MHz",
        "GPU": "Adreno 750",
        "综合评分": "77",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 186.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 2400",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "2,042,044",
        "Geekbench 6": "2085 / 6507",
        "CPU 组成": "10(1+2+3+4)",
        "核心频率": "3210 MHz",
        "GPU": "Samsung Xclipse 940",
        "综合评分": "72",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 174.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A16 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,628,541",
        "Geekbench 6": "2630 / 6744",
        "CPU 组成": "6(2+4)",
        "核心频率": "3460 MHz",
        "GPU": "Apple A16 GPU",
        "综合评分": "73",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 172.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 8400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,940,768",
        "Geekbench 6": "1581 / 6195",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP7",
        "综合评分": "65",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15 (iPhone 13 PM)",
      "score": 164.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 158.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,754,213",
        "Geekbench 6": "2004 / 5311",
        "CPU 组成": "8(1+2+2+3)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 740",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15 (iPhone 13)",
      "score": 157.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 148.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8s Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,801,694",
        "Geekbench 6": "1930 / 4817",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 735",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 146.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9200 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,811,490",
        "Geekbench 6": "1917 / 4509",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 146.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,660,394",
        "Geekbench 6": "1860 / 5045",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 732",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 142,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 9020",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,383,793",
        "Geekbench 6": "1370 / 4446",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2500 MHz",
        "GPU": "Maleoon 920",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14 (iPad)",
      "score": 141.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 139.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,755,232",
        "Geekbench 6": "1745 / 4351",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 138.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 138.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 9000",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,484,077",
        "Geekbench 6": "1693 / 4384",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G710 MP10",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 137.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 8300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,600,704",
        "Geekbench 6": "1375 / 4217",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G615 MP6",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 131.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Plus Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,425,446",
        "Geekbench 6": "1761 / 4688",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 730",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 131.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 131.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "score": 126.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 9010",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,177,196",
        "Geekbench 6": "1421 / 4323",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2300 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 125.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,306,452",
        "Geekbench 6": "1653 / 4349",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2910 MHz",
        "GPU": "Adreno 725",
        "综合评分": "51",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 123.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "Tensor G4",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,499,601",
        "Geekbench 6": "1750 / 4516",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 120.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,290,942",
        "Geekbench 6": "1675 / 4453",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 730",
        "综合评分": "52",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 119.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "Tensor G3",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,409,016",
        "Geekbench 6": "1722 / 4458",
        "CPU 组成": "9(1+4+4)",
        "核心频率": "2910 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "56",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 117.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 2200",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,434,169",
        "Geekbench 6": "1588 / 3958",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2800 MHz",
        "GPU": "Samsung Xclipse 920",
        "综合评分": "53",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 116.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 9000S",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,062,256",
        "Geekbench 6": "1325 / 4118",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2620 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 116.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 8200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,221,748",
        "Geekbench 6": "1230 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888+",
      "score": 114.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 888 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,208,784",
        "Geekbench 6": "1605 / 3996",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2995 MHz",
        "GPU": "Adreno 660",
        "综合评分": "50",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 114.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 888",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,119,714",
        "Geekbench 6": "1488 / 3373",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 660",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 114.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A13 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,101,477",
        "Geekbench 6": "1748 / 4187",
        "CPU 组成": "6(2+4)",
        "核心频率": "2650 MHz",
        "GPU": "Apple A13 GPU",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 113.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 2100",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,049,711",
        "Geekbench 6": "1435 / 3555",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2900 MHz",
        "GPU": "Mali-G78 MP14",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 110.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 9000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,079,281",
        "Geekbench 6": "1262 / 3507",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3130 MHz",
        "GPU": "Mali-G78 MP24",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 8100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,089,139",
        "Geekbench 6": "1139 / 3842",
        "CPU 组成": "8(4+4)",
        "核心频率": "2850 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 865 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "909,414",
        "Geekbench 6": "1254 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 870",
      "score": 103.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 870",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,010,069",
        "Geekbench 6": "1298 / 3520",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 650",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 100,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 865",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "976,177",
        "Geekbench 6": "1168 / 3431",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 1200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "960,724",
        "Geekbench 6": "1143 / 3353",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12(iPad)",
      "score": 95.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12",
      "score": 95.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 94.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "谷歌 Tensor",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,015,493",
        "Geekbench 6": "1477 / 3595",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2800 MHz",
        "GPU": "Mali-G78 MP20",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 990",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "901,346",
        "Geekbench 6": "1222 / 3060",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2730 MHz",
        "GPU": "Mali-G77 MP11",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7s Gen2",
      "score": 88.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 7s Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "794,638",
        "Geekbench 6": "1015 / 2687",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 710",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1100",
      "score": 88.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 1100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "972,810",
        "Geekbench 6": "1104 / 3321",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 87.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 778G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "781,542",
        "Geekbench 6": "1017 / 2943",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 87.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 780G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "782,789",
        "Geekbench 6": "1051 / 2971",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 782G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "806,420",
        "Geekbench 6": "1126 / 3034",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2700 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 1000 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "708,890",
        "Geekbench 6": "1031 / 3123",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A11",
      "score": 86.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A11 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "626,912",
        "Geekbench 6": "1093 / 1828",
        "CPU 组成": "6(2+4)",
        "核心频率": "2390 MHz",
        "GPU": "Apple A11 GPU",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 855+",
      "score": 85.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 855 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "859,084",
        "Geekbench 6": "1031 / 2864",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2960 MHz",
        "GPU": "Adreno 640",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 860",
      "score": 85.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 860",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "822,433",
        "Geekbench 6": "1004 / 2653",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2960 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 855",
      "score": 85.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 855",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "824,513",
        "Geekbench 6": "968 / 2731",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WM",
      "score": 83.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7 Gen1",
      "score": 82.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 7 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "840,330",
        "Geekbench 6": "1039 / 2885",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 644",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 7200Ultra",
      "score": 81.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 7200 Ultra",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "977,841",
        "Geekbench 6": "1193 / 2693",
        "CPU 组成": "8(2+6)",
        "核心频率": "2800 MHz",
        "GPU": "Mali-G610 MP4",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 9820",
      "score": 81.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 9820",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "745,471",
        "Geekbench 6": "1001 / 2322",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2730 MHz",
        "GPU": "Mali-G76 MP12",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 6 Gen1",
      "score": 81.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 6 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "736,675",
        "Geekbench 6": "935 / 2719",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 710",
        "综合评分": "36",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 8000",
      "score": 80,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 8000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "829,838",
        "Geekbench 6": "962 / 2558",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "-",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 980",
      "score": 77.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 980",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "736,755",
        "Geekbench 6": "928 / 2875",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G76 MP10",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1080",
      "score": 77.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 1080",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "729,766",
        "Geekbench 6": "1032 / 2507",
        "CPU 组成": "8(2+6)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 985",
      "score": 76.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A10X",
      "score": 76.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A10 Fusion",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "516,981",
        "Geekbench 6": "882 / 1484",
        "CPU 组成": "4(2+2)",
        "核心频率": "2340 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 820",
      "score": 75.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 820",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "609,659",
        "Geekbench 6": "839 / 2312",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G57 MP5",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1000L",
      "score": 74.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 820",
      "score": 72.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 820",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "602,614",
        "Geekbench 6": "836 / 2458",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G57 MP6",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 920",
      "score": 71.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 920",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "750,481",
        "Geekbench 6": "936 / 2318",
        "CPU 组成": "8(2+6)",
        "核心频率": "2500 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 9810",
      "score": 70.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 9810",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "583,956",
        "Geekbench 6": "769 / 2000",
        "CPU 组成": "8(4+4)",
        "核心频率": "2900 MHz",
        "GPU": "Mali-G72 MP18",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T820",
      "score": 70.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen2",
      "score": 69.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "560,863",
        "Geekbench 6": "923 / 2249",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 613",
        "综合评分": "34",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 845",
      "score": 66.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 845",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "595,284",
        "Geekbench 6": "563 / 2006",
        "CPU 组成": "8(4+4)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 630",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 695",
      "score": 66.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 695",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "592,015",
        "Geekbench 6": "905 / 2003",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T770",
      "score": 65,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen1",
      "score": 63.7,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "521,686",
        "Geekbench 6": "852 / 2048",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 750G",
      "score": 63.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 750G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "517,683",
        "Geekbench 6": "601 / 1882",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T760",
      "score": 63.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 800",
      "score": 62.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 800",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "612,841",
        "Geekbench 6": "665 / 2221",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP4",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 980",
      "score": 62.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 980",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "640,617",
        "Geekbench 6": "861 / 1858",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G76 MP5",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 810",
      "score": 61.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 810",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "565,851",
        "Geekbench 6": "797 / 2120",
        "CPU 组成": "8(2+6)",
        "核心频率": "2270 MHz",
        "GPU": "-",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 765G",
      "score": 60.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 765G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "597,974",
        "Geekbench 6": "799 / 1836",
        "CPU 组成": "8(1+1+6)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 620",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G99",
      "score": 57.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 810(6080)",
      "score": 57,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 810",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "569,913",
        "Geekbench 6": "684 / 1900",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 800U",
      "score": 56.5,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 800U",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "551,706",
        "Geekbench 6": "752 / 1836",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A10",
      "score": 56.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "A10 Fusion",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "516,981",
        "Geekbench 6": "882 / 1484",
        "CPU 组成": "4(2+2)",
        "核心频率": "2340 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T765",
      "score": 54.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 G90T",
      "score": 54.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 700(6020)",
      "score": 53,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 700",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "515,647",
        "Geekbench 6": "688 / 1794",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 730G",
      "score": 52.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 730G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "533,630",
        "Geekbench 6": "697 / 1809",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 618",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 480",
      "score": 52,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 480",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "435,710",
        "Geekbench 6": "689 / 1597",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "29",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 675",
      "score": 50.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 675",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "447,317",
        "Geekbench 6": "671 / 1695",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 612",
        "综合评分": "27",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 720",
      "score": 50.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "天玑 720",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "452,426",
        "Geekbench 6": "770 / 1844",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "29",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 970",
      "score": 48.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 970",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "470,805",
        "Geekbench 6": "420 / 1617",
        "CPU 组成": "8(4+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G72 MP12",
        "综合评分": "26",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 P90",
      "score": 48.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 835",
      "score": 47.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 835",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "438,016",
        "Geekbench 6": "427 / 1500",
        "CPU 组成": "8(4+4)",
        "核心频率": "2450 MHz",
        "GPU": "Adreno 540",
        "综合评分": "26",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T740",
      "score": 47.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 680",
      "score": 46.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 680",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "421,228",
        "Geekbench 6": "412 / 1410",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 610",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 960",
      "score": 46.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 960",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "366,515",
        "Geekbench 6": "403 / 1147",
        "CPU 组成": "8(4+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G71 MP8",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 710",
      "score": 44.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 710",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "417,439",
        "Geekbench 6": "431 / 1320",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 616",
        "综合评分": "25",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 8895",
      "score": 44.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 8895",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "437,463",
        "Geekbench 6": "419 / 1445",
        "CPU 组成": "8(4+4)",
        "核心频率": "2314 MHz",
        "GPU": "Mali-G71 MP20",
        "综合评分": "25",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 8890",
      "score": 42.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "猎户座 8890",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "413,736",
        "Geekbench 6": "413 / 1102",
        "CPU 组成": "8(4+4)",
        "核心频率": "2300 MHz",
        "GPU": "Mali-T880 MP12",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 950",
      "score": 42.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 660",
      "score": 42,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 660",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "347,995",
        "Geekbench 6": "360 / 1115",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 512",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A9",
      "score": 41.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "苹果 A9",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "419,670",
        "Geekbench 6": "633 / 1014",
        "CPU 组成": "2(2)",
        "核心频率": "1850 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 P70",
      "score": 41,
      "unit": "综合性能指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T616",
      "score": 40.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "虎贲 T616",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "388,158",
        "Geekbench 6": "452 / 1490",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP1",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 X30",
      "score": 40.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T618",
      "score": 40.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "虎贲 T618",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "308,208",
        "Geekbench 6": "445 / 1419",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G52 MP2",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 710F",
      "score": 40.3,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "麒麟 710F",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "323,894",
        "Geekbench 6": "352 / 1244",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G51 MP4",
        "综合评分": "23",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 665",
      "score": 40.1,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 665",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "329,457",
        "Geekbench 6": "321 / 1128",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 662",
      "score": 39.4,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 662",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "320,666",
        "Geekbench 6": "339 / 1088",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G85",
      "score": 39,
      "unit": "综合性能指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T610",
      "score": 38.6,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "虎贲 T610",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "320,967",
        "Geekbench 6": "418 / 1305",
        "CPU 组成": "8(2+6)",
        "核心频率": "1820 MHz",
        "GPU": "Mali-G52 MP2",
        "综合评分": "23",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G80",
      "score": 38.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 P60",
      "score": 37.1,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 821",
      "score": 35.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 821",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "312,361",
        "Geekbench 6": "390 / 792",
        "CPU 组成": "4(2+2)",
        "核心频率": "2342 MHz",
        "GPU": "Adreno 530",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T606",
      "score": 35.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 636",
      "score": 34.2,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 636",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "282,713",
        "Geekbench 6": "294 / 1083",
        "CPU 组成": "8(4+4)",
        "核心频率": "1800 MHz",
        "GPU": "Adreno 509",
        "综合评分": "20",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 X20",
      "score": 33.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1",
      "score": 32,
      "unit": "综合性能指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 7420",
      "score": 29.6,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 625",
      "score": 29,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 625",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "218,879",
        "Geekbench 6": "189 / 862",
        "CPU 组成": "8(8)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 506",
        "综合评分": "18",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 P35",
      "score": 28.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "晶晨",
      "model": "S922X",
      "score": 26.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "英伟达",
      "model": "Tegra K1(64bit)",
      "score": 25.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A8",
      "score": 24.5,
      "unit": "综合性能指数"
    },
    {
      "brand": "小米",
      "model": "澎湃 S1",
      "score": 23.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 SC9863A",
      "score": 22.9,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 439",
      "score": 22.8,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 439",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "193,115",
        "Geekbench 6": "199 / 795",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 505",
        "综合评分": "20",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 430",
      "score": 21.9,
      "unit": "综合性能指数",
      "specs": {
        "处理器规格名": "骁龙 430",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "180,440",
        "Geekbench 6": "205 / 827",
        "CPU 组成": "8(8)",
        "核心频率": "1400 MHz",
        "GPU": "Adreno 505",
        "综合评分": "13",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 810",
      "score": 21.8,
      "unit": "综合性能指数"
    },
    {
      "brand": "博通",
      "model": "BCM2711(2GHz)",
      "score": 21.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "苹果",
      "model": "A7",
      "score": 20.7,
      "unit": "综合性能指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 808",
      "score": 20.4,
      "unit": "综合性能指数"
    },
    {
      "brand": "英伟达",
      "model": "Tegra K1(32bit)",
      "score": 18.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "博通",
      "model": "BCM2711(树莓派4B)",
      "score": 18.2,
      "unit": "综合性能指数"
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1(NS底座)",
      "score": 15.3,
      "unit": "综合性能指数"
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1(NS掌机)",
      "score": 15.2,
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9500",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "3,485,039",
        "Geekbench 6": "3228 / 9553",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "4210 MHz",
        "GPU": "Mali-G1 Ultra MP12",
        "综合评分": "96",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "score": 611,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Elite Gen 5",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,942,923",
        "Geekbench 6": "3640 / 11033",
        "CPU 组成": "8(2+6)",
        "核心频率": "4610 MHz",
        "GPU": "Adreno 840",
        "综合评分": "97",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "score": 587.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A19 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "2,568,709",
        "Geekbench 6": "3970 / 10558",
        "CPU 组成": "6(2+4)",
        "核心频率": "4260 MHz",
        "GPU": "Apple A19 Pro GPU",
        "综合评分": "93",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,820,364",
        "Geekbench 6": "2797 / 8767",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3620 MHz",
        "GPU": "Mali-G925 MP12",
        "综合评分": "88",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A19",
      "score": 496.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A19 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "2,568,709",
        "Geekbench 6": "3970 / 10558",
        "CPU 组成": "6(2+4)",
        "核心频率": "4260 MHz",
        "GPU": "Apple A19 Pro GPU",
        "综合评分": "93",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 489.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Elite (Gen 4)",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,119,308",
        "Geekbench 6": "3041 / 9494",
        "CPU 组成": "8(2+6)",
        "核心频率": "4320 MHz",
        "GPU": "Adreno 830",
        "综合评分": "90",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 484.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "Xring O1",
        "厂商": "Xiaomi (小米)",
        "AnTuTu 11": "2,998,904",
        "Geekbench 6": "2746 / 8431",
        "CPU 组成": "10(2+4+2+2)",
        "核心频率": "3900 MHz",
        "GPU": "Mali-G925 MP16",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 458.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 5",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,068,952",
        "Geekbench 6": "2903 / 9602",
        "CPU 组成": "8(2+6)",
        "核心频率": "3800 MHz",
        "GPU": "Adreno 829",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9300",
      "score": 452.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,415,558",
        "Geekbench 6": "2142 / 7125",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP12",
        "综合评分": "78",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 424.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "2,342,433",
        "Geekbench 6": "2205 / 7192",
        "CPU 组成": "8(1+3+2+2)",
        "核心频率": "3300 MHz",
        "GPU": "Adreno 750",
        "综合评分": "77",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 403.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 336.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A17 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,452,754",
        "Geekbench 6": "2972 / 7397",
        "CPU 组成": "6(2+4)",
        "核心频率": "3780 MHz",
        "GPU": "Apple A17 GPU",
        "综合评分": "76",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 329.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 8400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,940,768",
        "Geekbench 6": "1581 / 6195",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP7",
        "综合评分": "65",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 321.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9200 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,811,490",
        "Geekbench 6": "1917 / 4509",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 315.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,754,213",
        "Geekbench 6": "2004 / 5311",
        "CPU 组成": "8(1+2+2+3)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 740",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 312.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 2400",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "2,042,044",
        "Geekbench 6": "2085 / 6507",
        "CPU 组成": "10(1+2+3+4)",
        "核心频率": "3210 MHz",
        "GPU": "Samsung Xclipse 940",
        "综合评分": "72",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 296.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,755,232",
        "Geekbench 6": "1745 / 4351",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 265.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 264.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 8300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,600,704",
        "Geekbench 6": "1375 / 4217",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G615 MP6",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 262.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A16 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,628,541",
        "Geekbench 6": "2630 / 6744",
        "CPU 组成": "6(2+4)",
        "核心频率": "3460 MHz",
        "GPU": "Apple A16 GPU",
        "综合评分": "73",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 255.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8s Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,801,694",
        "Geekbench 6": "1930 / 4817",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 735",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 255.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,660,394",
        "Geekbench 6": "1860 / 5045",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 732",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 248.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15 (5GPU)",
      "score": 240.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 219,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Plus Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,425,446",
        "Geekbench 6": "1761 / 4688",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 730",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15 (4GPU)",
      "score": 203.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 197.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 9000",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,484,077",
        "Geekbench 6": "1693 / 4384",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G710 MP10",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14(iPad)",
      "score": 195.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 193.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "Tensor G4",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,499,601",
        "Geekbench 6": "1750 / 4516",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 188.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,290,942",
        "Geekbench 6": "1675 / 4453",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 730",
        "综合评分": "52",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 177.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "Tensor G3",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,409,016",
        "Geekbench 6": "1722 / 4458",
        "CPU 组成": "9(1+4+4)",
        "核心频率": "2910 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "56",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,306,452",
        "Geekbench 6": "1653 / 4349",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2910 MHz",
        "GPU": "Adreno 725",
        "综合评分": "51",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 158.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 157.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 2200",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,434,169",
        "Geekbench 6": "1588 / 3958",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2800 MHz",
        "GPU": "Samsung Xclipse 920",
        "综合评分": "53",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 153.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 9020",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,383,793",
        "Geekbench 6": "1370 / 4446",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2500 MHz",
        "GPU": "Maleoon 920",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 143.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A13 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,101,477",
        "Geekbench 6": "1748 / 4187",
        "CPU 组成": "6(2+4)",
        "核心频率": "2650 MHz",
        "GPU": "Apple A13 GPU",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 142.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 9000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,079,281",
        "Geekbench 6": "1262 / 3507",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3130 MHz",
        "GPU": "Mali-G78 MP24",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 9010",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,177,196",
        "Geekbench 6": "1421 / 4323",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2300 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 136.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "谷歌 Tensor",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,015,493",
        "Geekbench 6": "1477 / 3595",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2800 MHz",
        "GPU": "Mali-G78 MP20",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 133.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 8200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,221,748",
        "Geekbench 6": "1230 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 131.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 9000S",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,062,256",
        "Geekbench 6": "1325 / 4118",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2620 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 124.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 2100",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,049,711",
        "Geekbench 6": "1435 / 3555",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2900 MHz",
        "GPU": "Mali-G78 MP14",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888+",
      "score": 123.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 888 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,208,784",
        "Geekbench 6": "1605 / 3996",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2995 MHz",
        "GPU": "Adreno 660",
        "综合评分": "50",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 123.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 888",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,119,714",
        "Geekbench 6": "1488 / 3373",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 660",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 115.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 8100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,089,139",
        "Geekbench 6": "1139 / 3842",
        "CPU 组成": "8(4+4)",
        "核心频率": "2850 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12(ipad)",
      "score": 111.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 865 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "909,414",
        "Geekbench 6": "1254 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 7200Ultra",
      "score": 106.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 7200 Ultra",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "977,841",
        "Geekbench 6": "1193 / 2693",
        "CPU 组成": "8(2+6)",
        "核心频率": "2800 MHz",
        "GPU": "Mali-G610 MP4",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 870",
      "score": 105.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 870",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,010,069",
        "Geekbench 6": "1298 / 3520",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 650",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 865",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "976,177",
        "Geekbench 6": "1168 / 3431",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12",
      "score": 96.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1200(8050)",
      "score": 94.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 1200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "960,724",
        "Geekbench 6": "1143 / 3353",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 8000",
      "score": 91,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 8000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "829,838",
        "Geekbench 6": "962 / 2558",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "-",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A10X",
      "score": 89.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A10 Fusion",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "516,981",
        "Geekbench 6": "882 / 1484",
        "CPU 组成": "4(2+2)",
        "核心频率": "2340 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1100",
      "score": 88.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 1100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "972,810",
        "Geekbench 6": "1104 / 3321",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 990",
      "score": 87.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 990",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "901,346",
        "Geekbench 6": "1222 / 3060",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2730 MHz",
        "GPU": "Mali-G77 MP11",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1000+",
      "score": 87.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 1000 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "708,890",
        "Geekbench 6": "1031 / 3123",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 860",
      "score": 86.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 860",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "822,433",
        "Geekbench 6": "1004 / 2653",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2960 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 855+",
      "score": 86.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 855 Plus",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "859,084",
        "Geekbench 6": "1031 / 2864",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2960 MHz",
        "GPU": "Adreno 640",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 990 5G",
      "score": 86.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "迅鲲 1300T",
      "score": 85.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 855",
      "score": 78.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 855",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "824,513",
        "Geekbench 6": "968 / 2731",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 9820",
      "score": 75.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 9820",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "745,471",
        "Geekbench 6": "1001 / 2322",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2730 MHz",
        "GPU": "Mali-G76 MP12",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7 Gen1",
      "score": 73.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 7 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "840,330",
        "Geekbench 6": "1039 / 2885",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 644",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WM",
      "score": 72.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 782G",
      "score": 71.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 782G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "806,420",
        "Geekbench 6": "1126 / 3034",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2700 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1",
      "score": 70.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 7s Gen2",
      "score": 70.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 7s Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "794,638",
        "Geekbench 6": "1015 / 2687",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 710",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A11",
      "score": 68.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A11 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "626,912",
        "Geekbench 6": "1093 / 1828",
        "CPU 组成": "6(2+4)",
        "核心频率": "2390 MHz",
        "GPU": "Apple A11 GPU",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 67.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 780G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "782,789",
        "Geekbench 6": "1051 / 2971",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 980",
      "score": 63.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 980",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "736,755",
        "Geekbench 6": "928 / 2875",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G76 MP10",
        "综合评分": "35",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 61.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 778G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "781,542",
        "Geekbench 6": "1017 / 2943",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 820",
      "score": 60.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 820",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "609,659",
        "Geekbench 6": "839 / 2312",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G57 MP5",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1000L",
      "score": 60.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 985",
      "score": 59.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 1080",
      "score": 56.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 1080",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "729,766",
        "Geekbench 6": "1032 / 2507",
        "CPU 组成": "8(2+6)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 920",
      "score": 56.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 920",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "750,481",
        "Geekbench 6": "936 / 2318",
        "CPU 组成": "8(2+6)",
        "核心频率": "2500 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 6 Gen1",
      "score": 54.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 6 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "736,675",
        "Geekbench 6": "935 / 2719",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 710",
        "综合评分": "36",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1(NS底座)",
      "score": 54,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 820",
      "score": 52.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 820",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "602,614",
        "Geekbench 6": "836 / 2458",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G57 MP6",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T820",
      "score": 50.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 9810",
      "score": 49.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 9810",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "583,956",
        "Geekbench 6": "769 / 2000",
        "CPU 组成": "8(4+4)",
        "核心频率": "2900 MHz",
        "GPU": "Mali-G72 MP18",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T770",
      "score": 45.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A10",
      "score": 45.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "A10 Fusion",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "516,981",
        "Geekbench 6": "882 / 1484",
        "CPU 组成": "4(2+2)",
        "核心频率": "2340 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 845",
      "score": 44.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 845",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "595,284",
        "Geekbench 6": "563 / 2006",
        "CPU 组成": "8(4+4)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 630",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 800U",
      "score": 42.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 800U",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "551,706",
        "Geekbench 6": "752 / 1836",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 765G",
      "score": 42.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 765G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "597,974",
        "Geekbench 6": "799 / 1836",
        "CPU 组成": "8(1+1+6)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 620",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 835",
      "score": 41.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 835",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "438,016",
        "Geekbench 6": "427 / 1500",
        "CPU 组成": "8(4+4)",
        "核心频率": "2450 MHz",
        "GPU": "Adreno 540",
        "综合评分": "26",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 695",
      "score": 41,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 695",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "592,015",
        "Geekbench 6": "905 / 2003",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 810",
      "score": 39.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 810",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "565,851",
        "Geekbench 6": "797 / 2120",
        "CPU 组成": "8(2+6)",
        "核心频率": "2270 MHz",
        "GPU": "-",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T760",
      "score": 39.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 800",
      "score": 37.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 800",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "612,841",
        "Geekbench 6": "665 / 2221",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP4",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 980",
      "score": 37.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 980",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "640,617",
        "Geekbench 6": "861 / 1858",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G76 MP5",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 8895",
      "score": 36.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 8895",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "437,463",
        "Geekbench 6": "419 / 1445",
        "CPU 组成": "8(4+4)",
        "核心频率": "2314 MHz",
        "GPU": "Mali-G71 MP20",
        "综合评分": "25",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen1",
      "score": 35.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "521,686",
        "Geekbench 6": "852 / 2048",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 750G",
      "score": 35.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 750G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "517,683",
        "Geekbench 6": "601 / 1882",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 730G",
      "score": 33.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 730G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "533,630",
        "Geekbench 6": "697 / 1809",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 618",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 821",
      "score": 33.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 821",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "312,361",
        "Geekbench 6": "390 / 792",
        "CPU 组成": "4(2+2)",
        "核心频率": "2342 MHz",
        "GPU": "Adreno 530",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G90T",
      "score": 33,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "天玑 810(6080)",
      "score": 32.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 810",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "569,913",
        "Geekbench 6": "684 / 1900",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 480",
      "score": 32.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 480",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "435,710",
        "Geekbench 6": "689 / 1597",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "29",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "英伟达",
      "model": "Tegra X1(NS掌机)",
      "score": 32.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 970",
      "score": 31.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 970",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "470,805",
        "Geekbench 6": "420 / 1617",
        "CPU 组成": "8(4+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G72 MP12",
        "综合评分": "26",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G99",
      "score": 30.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "苹果",
      "model": "A9",
      "score": 29,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "苹果 A9",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "419,670",
        "Geekbench 6": "633 / 1014",
        "CPU 组成": "2(2)",
        "核心频率": "1850 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 700(6020)",
      "score": 28.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 700",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "515,647",
        "Geekbench 6": "688 / 1794",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 710",
      "score": 27.3,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 710",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "417,439",
        "Geekbench 6": "431 / 1320",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 616",
        "综合评分": "25",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 720",
      "score": 27.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "天玑 720",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "452,426",
        "Geekbench 6": "770 / 1844",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "29",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "英伟达",
      "model": "Tegra K1(64bit)",
      "score": 27.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "三星",
      "model": "Exynos 8890",
      "score": 26.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "猎户座 8890",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "413,736",
        "Geekbench 6": "413 / 1102",
        "CPU 组成": "8(4+4)",
        "核心频率": "2300 MHz",
        "GPU": "Mali-T880 MP12",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "英伟达",
      "model": "Tegra K1(32bit)",
      "score": 25.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 960",
      "score": 25.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 960",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "366,515",
        "Geekbench 6": "403 / 1147",
        "CPU 组成": "8(4+4)",
        "核心频率": "2360 MHz",
        "GPU": "Mali-G71 MP8",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T765",
      "score": 25.3,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen2",
      "score": 22.2,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "560,863",
        "Geekbench 6": "923 / 2249",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 613",
        "综合评分": "34",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 X30",
      "score": 22.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 P90",
      "score": 22.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 810",
      "score": 21.9,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 680",
      "score": 18.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 680",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "421,228",
        "Geekbench 6": "412 / 1410",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 610",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 675",
      "score": 18.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 675",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "447,317",
        "Geekbench 6": "671 / 1695",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 612",
        "综合评分": "27",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T740",
      "score": 17.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 G85",
      "score": 17.1,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 G80",
      "score": 17,
      "unit": "综合图形指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T618",
      "score": 16.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "虎贲 T618",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "308,208",
        "Geekbench 6": "445 / 1419",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G52 MP2",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 660",
      "score": 16.5,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 660",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "347,995",
        "Geekbench 6": "360 / 1115",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 512",
        "综合评分": "21",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "晶晨",
      "model": "S922X",
      "score": 16,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 P70",
      "score": 15.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 808",
      "score": 15.2,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 665",
      "score": 15.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 665",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "329,457",
        "Geekbench 6": "321 / 1128",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 7420",
      "score": 15,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 662",
      "score": 14.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 662",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "320,666",
        "Geekbench 6": "339 / 1088",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 P60",
      "score": 13.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "华为",
      "model": "麒麟 710F",
      "score": 13.4,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "麒麟 710F",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "323,894",
        "Geekbench 6": "352 / 1244",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G51 MP4",
        "综合评分": "23",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T610",
      "score": 13.1,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "虎贲 T610",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "320,967",
        "Geekbench 6": "418 / 1305",
        "CPU 组成": "8(2+6)",
        "核心频率": "1820 MHz",
        "GPU": "Mali-G52 MP2",
        "综合评分": "23",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 950",
      "score": 11.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 636",
      "score": 11.6,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 636",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "282,713",
        "Geekbench 6": "294 / 1083",
        "CPU 组成": "8(4+4)",
        "核心频率": "1800 MHz",
        "GPU": "Adreno 509",
        "综合评分": "20",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A8",
      "score": 11.6,
      "unit": "综合图形指数"
    },
    {
      "brand": "小米",
      "model": "澎湃S1",
      "score": 10.5,
      "unit": "综合图形指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T616",
      "score": 9.7,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "虎贲 T616",
        "厂商": "Unisoc (紫光展锐)",
        "AnTuTu 11": "388,158",
        "Geekbench 6": "452 / 1490",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Mali-G57 MP1",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A7",
      "score": 9,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 X20",
      "score": 9,
      "unit": "综合图形指数"
    },
    {
      "brand": "紫光",
      "model": "展锐 T606",
      "score": 8.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "联发科",
      "model": "曦力 P35",
      "score": 7.4,
      "unit": "综合图形指数"
    },
    {
      "brand": "高通",
      "model": "骁龙 439",
      "score": 6.9,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 439",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "193,115",
        "Geekbench 6": "199 / 795",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 505",
        "综合评分": "20",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 625",
      "score": 6.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 625",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "218,879",
        "Geekbench 6": "189 / 862",
        "CPU 组成": "8(8)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 506",
        "综合评分": "18",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 430",
      "score": 6.8,
      "unit": "综合图形指数",
      "specs": {
        "处理器规格名": "骁龙 430",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "180,440",
        "Geekbench 6": "205 / 827",
        "CPU 组成": "8(8)",
        "核心频率": "1400 MHz",
        "GPU": "Adreno 505",
        "综合评分": "13",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 SC9863A",
      "score": 5.8,
      "unit": "综合图形指数"
    },
    {
      "brand": "博通",
      "model": "BCM2711(超频750MHz)",
      "score": 3.7,
      "unit": "综合图形指数"
    },
    {
      "brand": "博通",
      "model": "BCM2711(树莓派4B)",
      "score": 2.6,
      "unit": "综合图形指数"
    }
  ],
  "mobileCpuEfficiency": [
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "score": 171.5,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "Xring O1",
        "厂商": "Xiaomi (小米)",
        "AnTuTu 11": "2,998,904",
        "Geekbench 6": "2746 / 8431",
        "CPU 组成": "10(2+4+2+2)",
        "核心频率": "3900 MHz",
        "GPU": "Mali-G925 MP16",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 166.1,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8 Elite (Gen 4)",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,119,308",
        "Geekbench 6": "3041 / 9494",
        "CPU 组成": "8(2+6)",
        "核心频率": "4320 MHz",
        "GPU": "Adreno 830",
        "综合评分": "90",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "score": 162.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 9400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,820,364",
        "Geekbench 6": "2797 / 8767",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3620 MHz",
        "GPU": "Mali-G925 MP12",
        "综合评分": "88",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 152.5,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 8400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,940,768",
        "Geekbench 6": "1581 / 6195",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP7",
        "综合评分": "65",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 149.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "A17 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,452,754",
        "Geekbench 6": "2972 / 7397",
        "CPU 组成": "6(2+4)",
        "核心频率": "3780 MHz",
        "GPU": "Apple A17 GPU",
        "综合评分": "76",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9300+",
      "score": 144,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 9300 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,351,914",
        "Geekbench 6": "2250 / 7315",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3400 MHz",
        "GPU": "Mali-G720 MP12",
        "综合评分": "78",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 138.3,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "2,342,433",
        "Geekbench 6": "2205 / 7192",
        "CPU 组成": "8(1+3+2+2)",
        "核心频率": "3300 MHz",
        "GPU": "Adreno 750",
        "综合评分": "77",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 129.2,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,660,394",
        "Geekbench 6": "1860 / 5045",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 732",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 123.2,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,754,213",
        "Geekbench 6": "2004 / 5311",
        "CPU 组成": "8(1+2+2+3)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 740",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 121.4,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 9200 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,811,490",
        "Geekbench 6": "1917 / 4509",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 120.5,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 119.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8s Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,801,694",
        "Geekbench 6": "1930 / 4817",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 735",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 119,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 8100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,089,139",
        "Geekbench 6": "1139 / 3842",
        "CPU 组成": "8(4+4)",
        "核心频率": "2850 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 115.7,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 8200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,221,748",
        "Geekbench 6": "1230 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 114.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,306,452",
        "Geekbench 6": "1653 / 4349",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2910 MHz",
        "GPU": "Adreno 725",
        "综合评分": "51",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8300 Ultra",
      "score": 114.6,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 8300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,600,704",
        "Geekbench 6": "1375 / 4217",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G615 MP6",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 112.1,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "麒麟 9000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,079,281",
        "Geekbench 6": "1262 / 3507",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3130 MHz",
        "GPU": "Mali-G78 MP24",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 112,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "猎户座 2400",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "2,042,044",
        "Geekbench 6": "2085 / 6507",
        "CPU 组成": "10(1+2+3+4)",
        "核心频率": "3210 MHz",
        "GPU": "Samsung Xclipse 940",
        "综合评分": "72",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 107.5,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8 Plus Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,425,446",
        "Geekbench 6": "1761 / 4688",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 730",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 106.3,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 9000",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,484,077",
        "Geekbench 6": "1693 / 4384",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G710 MP10",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 104.4,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "A13 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,101,477",
        "Geekbench 6": "1748 / 4187",
        "CPU 组成": "6(2+4)",
        "核心频率": "2650 MHz",
        "GPU": "Apple A13 GPU",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 103.1,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "Tensor G4",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,499,601",
        "Geekbench 6": "1750 / 4516",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 100,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 865",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "976,177",
        "Geekbench 6": "1168 / 3431",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 98.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "麒麟 9000S",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,062,256",
        "Geekbench 6": "1325 / 4118",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2620 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 94.2,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 778G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "781,542",
        "Geekbench 6": "1017 / 2943",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 93.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "Tensor G3",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,409,016",
        "Geekbench 6": "1722 / 4458",
        "CPU 组成": "9(1+4+4)",
        "核心频率": "2910 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "56",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 92.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 888",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,119,714",
        "Geekbench 6": "1488 / 3373",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 660",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1200",
      "score": 91.6,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 1200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "960,724",
        "Geekbench 6": "1143 / 3353",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 695",
      "score": 90.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 695",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "592,015",
        "Geekbench 6": "905 / 2003",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 855",
      "score": 87.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 855",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "824,513",
        "Geekbench 6": "968 / 2731",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7 Gen1",
      "score": 87.3,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 7 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "840,330",
        "Geekbench 6": "1039 / 2885",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 644",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 86.6,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 780G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "782,789",
        "Geekbench 6": "1051 / 2971",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 820",
      "score": 84.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 820",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "609,659",
        "Geekbench 6": "839 / 2312",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G57 MP5",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen2",
      "score": 82.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "560,863",
        "Geekbench 6": "923 / 2249",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 613",
        "综合评分": "34",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1080",
      "score": 82.7,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 1080",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "729,766",
        "Geekbench 6": "1032 / 2507",
        "CPU 组成": "8(2+6)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen1",
      "score": 81.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 4 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "521,686",
        "Geekbench 6": "852 / 2048",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 81.7,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 8 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,290,942",
        "Geekbench 6": "1675 / 4453",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 730",
        "综合评分": "52",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 920",
      "score": 81,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 920",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "750,481",
        "Geekbench 6": "936 / 2318",
        "CPU 组成": "8(2+6)",
        "核心频率": "2500 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 810",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "569,913",
        "Geekbench 6": "684 / 1900",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 800U",
      "score": 71.8,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 800U",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "551,706",
        "Geekbench 6": "752 / 1836",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 700",
      "score": 68.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "天玑 700",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "515,647",
        "Geekbench 6": "688 / 1794",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 845",
      "score": 67.9,
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 845",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "595,284",
        "Geekbench 6": "563 / 2006",
        "CPU 组成": "8(4+4)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 630",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 662",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "320,666",
        "Geekbench 6": "339 / 1088",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "unit": "CPU 能效指数",
      "specs": {
        "处理器规格名": "骁龙 820",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "333,877",
        "Geekbench 6": "356 / 615",
        "CPU 组成": "4(2+2)",
        "核心频率": "2150 MHz",
        "GPU": "Adreno 530",
        "综合评分": "20",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "stability": 58,
      "specs": {
        "处理器规格名": "天玑 9400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,820,364",
        "Geekbench 6": "2797 / 8767",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3620 MHz",
        "GPU": "Mali-G925 MP12",
        "综合评分": "88",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "score": 6949,
      "unit": "3DMark WLE 峰值分",
      "extra": 58,
      "stability": 58,
      "specs": {
        "处理器规格名": "骁龙 8 Elite (Gen 4)",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,119,308",
        "Geekbench 6": "3041 / 9494",
        "CPU 组成": "8(2+6)",
        "核心频率": "4320 MHz",
        "GPU": "Adreno 830",
        "综合评分": "90",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "stability": 70,
      "specs": {
        "处理器规格名": "Xring O1",
        "厂商": "Xiaomi (小米)",
        "AnTuTu 11": "2,998,904",
        "Geekbench 6": "2746 / 8431",
        "CPU 组成": "10(2+4+2+2)",
        "核心频率": "3900 MHz",
        "GPU": "Mali-G925 MP16",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9300",
      "score": 5822,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.7,
      "stability": 74.7,
      "specs": {
        "处理器规格名": "天玑 9300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "2,415,558",
        "Geekbench 6": "2142 / 7125",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP12",
        "综合评分": "78",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "score": 5683,
      "unit": "3DMark WLE 峰值分",
      "extra": 82,
      "stability": 82,
      "specs": {
        "处理器规格名": "骁龙 8 Gen 5",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "3,068,952",
        "Geekbench 6": "2903 / 9602",
        "CPU 组成": "8(2+6)",
        "核心频率": "3800 MHz",
        "GPU": "Adreno 829",
        "综合评分": "86",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "score": 5170,
      "unit": "3DMark WLE 峰值分",
      "extra": 89.6,
      "stability": 89.6,
      "specs": {
        "处理器规格名": "骁龙 8 Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "2,342,433",
        "Geekbench 6": "2205 / 7192",
        "CPU 组成": "8(1+3+2+2)",
        "核心频率": "3300 MHz",
        "GPU": "Adreno 750",
        "综合评分": "77",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "score": 5148,
      "unit": "3DMark WLE 峰值分",
      "extra": 76,
      "stability": 76,
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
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
      "stability": 78,
      "specs": {
        "处理器规格名": "A18 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,915,175",
        "Geekbench 6": "3518 / 8950",
        "CPU 组成": "6(2+4)",
        "核心频率": "4050 MHz",
        "GPU": "Apple A18 Pro GPU",
        "综合评分": "84",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "score": 4384,
      "unit": "3DMark WLE 峰值分",
      "extra": 60,
      "stability": 60,
      "specs": {
        "处理器规格名": "猎户座 2400",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "2,042,044",
        "Geekbench 6": "2085 / 6507",
        "CPU 组成": "10(1+2+3+4)",
        "核心频率": "3210 MHz",
        "GPU": "Samsung Xclipse 940",
        "综合评分": "72",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "score": 4345,
      "unit": "3DMark WLE 峰值分",
      "extra": 63.7,
      "stability": 63.7,
      "specs": {
        "处理器规格名": "A17 Pro",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,452,754",
        "Geekbench 6": "2972 / 7397",
        "CPU 组成": "6(2+4)",
        "核心频率": "3780 MHz",
        "GPU": "Apple A17 GPU",
        "综合评分": "76",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "score": 4128,
      "unit": "3DMark WLE 峰值分",
      "extra": 80,
      "stability": 80,
      "specs": {
        "处理器规格名": "天玑 8400",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,940,768",
        "Geekbench 6": "1581 / 6195",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3250 MHz",
        "GPU": "Mali-G720 MP7",
        "综合评分": "65",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "8 Gen2领先版(红魔)",
      "score": 3926,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.4,
      "stability": 98.4,
      "specs": {
        "处理器规格名": "骁龙 8 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,754,213",
        "Geekbench 6": "2004 / 5311",
        "CPU 组成": "8(1+2+2+3)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 740",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "score": 3900,
      "unit": "3DMark WLE 峰值分",
      "extra": 73,
      "stability": 73,
      "specs": {
        "处理器规格名": "天玑 9200 Plus",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,811,490",
        "Geekbench 6": "1917 / 4509",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "score": 3782,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.7,
      "stability": 78.7,
      "specs": {
        "处理器规格名": "骁龙 8 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,754,213",
        "Geekbench 6": "2004 / 5311",
        "CPU 组成": "8(1+2+2+3)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 740",
        "综合评分": "63",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9200",
      "score": 3776,
      "unit": "3DMark WLE 峰值分",
      "extra": 76.7,
      "stability": 76.7,
      "specs": {
        "处理器规格名": "天玑 9200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,755,232",
        "Geekbench 6": "1745 / 4351",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G715 MP11",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12Z",
      "score": 3544,
      "unit": "3DMark WLE 峰值分",
      "extra": 75.5,
      "stability": 75.5,
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A16",
      "score": 3383,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.6,
      "stability": 74.6,
      "specs": {
        "处理器规格名": "A16 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,628,541",
        "Geekbench 6": "2630 / 6744",
        "CPU 组成": "6(2+4)",
        "核心频率": "3460 MHz",
        "GPU": "Apple A16 GPU",
        "综合评分": "73",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "score": 3251,
      "unit": "3DMark WLE 峰值分",
      "extra": 77,
      "stability": 77,
      "specs": {
        "处理器规格名": "骁龙 8s Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,801,694",
        "Geekbench 6": "1930 / 4817",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 735",
        "综合评分": "62",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "score": 3230,
      "unit": "3DMark WLE 峰值分",
      "extra": 83.9,
      "stability": 83.9,
      "specs": {
        "处理器规格名": "天玑 8300",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,600,704",
        "Geekbench 6": "1375 / 4217",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3350 MHz",
        "GPU": "Mali-G615 MP6",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A12X",
      "score": 3140,
      "unit": "3DMark WLE 峰值分",
      "extra": 77.6,
      "stability": 77.6,
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "score": 3091,
      "unit": "3DMark WLE 峰值分",
      "extra": 85.8,
      "stability": 85.8,
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 3",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,660,394",
        "Geekbench 6": "1860 / 5045",
        "CPU 组成": "8(1+4+3)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 732",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15(5GPU)",
      "score": 3056,
      "unit": "3DMark WLE 峰值分",
      "extra": 77.2,
      "stability": 77.2,
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "score": 2815,
      "unit": "3DMark WLE 峰值分",
      "extra": 74.9,
      "stability": 74.9,
      "specs": {
        "处理器规格名": "骁龙 8 Plus Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,425,446",
        "Geekbench 6": "1761 / 4688",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 730",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "score": 2613,
      "unit": "3DMark WLE 峰值分",
      "extra": 62.3,
      "stability": 62.3,
      "specs": {
        "处理器规格名": "骁龙 8 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,290,942",
        "Geekbench 6": "1675 / 4453",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Adreno 730",
        "综合评分": "52",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "score": 2576,
      "unit": "3DMark WLE 峰值分",
      "extra": 69,
      "stability": 69,
      "specs": {
        "处理器规格名": "Tensor G4",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,499,601",
        "Geekbench 6": "1750 / 4516",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "57",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A15(4GPU)",
      "score": 2560,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.5,
      "stability": 78.5,
      "specs": {
        "处理器规格名": "A15 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,418,085",
        "Geekbench 6": "2303 / 5725",
        "CPU 组成": "6(2+4)",
        "核心频率": "3230 MHz",
        "GPU": "Apple A15 GPU",
        "综合评分": "66",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "score": 2455,
      "unit": "3DMark WLE 峰值分",
      "extra": 63,
      "stability": 63,
      "specs": {
        "处理器规格名": "Tensor G3",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,409,016",
        "Geekbench 6": "1722 / 4458",
        "CPU 组成": "9(1+4+4)",
        "核心频率": "2910 MHz",
        "GPU": "Mali-G715 MP7",
        "综合评分": "56",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14(iPad)",
      "score": 2396,
      "unit": "3DMark WLE 峰值分",
      "extra": 83,
      "stability": 83,
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "score": 2360,
      "unit": "3DMark WLE 峰值分",
      "extra": 88.3,
      "stability": 88.3,
      "specs": {
        "处理器规格名": "天玑 9000",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,484,077",
        "Geekbench 6": "1693 / 4384",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3050 MHz",
        "GPU": "Mali-G710 MP10",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2200",
      "score": 2134,
      "unit": "3DMark WLE 峰值分",
      "extra": 66.2,
      "stability": 66.2,
      "specs": {
        "处理器规格名": "猎户座 2200",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,434,169",
        "Geekbench 6": "1588 / 3958",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2800 MHz",
        "GPU": "Samsung Xclipse 920",
        "综合评分": "53",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A14",
      "score": 2131,
      "unit": "3DMark WLE 峰值分",
      "extra": 66.7,
      "stability": 66.7,
      "specs": {
        "处理器规格名": "A14 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,328,132",
        "Geekbench 6": "2124 / 4871",
        "CPU 组成": "6(2+4)",
        "核心频率": "3100 MHz",
        "GPU": "Apple A14 GPU",
        "综合评分": "61",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "谷歌",
      "model": "Tensor",
      "score": 2088,
      "unit": "3DMark WLE 峰值分",
      "extra": 47,
      "stability": 47,
      "specs": {
        "处理器规格名": "谷歌 Tensor",
        "厂商": "Google (谷歌)",
        "AnTuTu 11": "1,015,493",
        "Geekbench 6": "1477 / 3595",
        "CPU 组成": "8(2+2+4)",
        "核心频率": "2800 MHz",
        "GPU": "Mali-G78 MP20",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "score": 1977,
      "unit": "3DMark WLE 峰值分",
      "extra": 86.1,
      "stability": 86.1,
      "specs": {
        "处理器规格名": "骁龙 7 Plus Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,306,452",
        "Geekbench 6": "1653 / 4349",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2910 MHz",
        "GPU": "Adreno 725",
        "综合评分": "51",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000",
      "score": 1911,
      "unit": "3DMark WLE 峰值分",
      "extra": 67.2,
      "stability": 67.2,
      "specs": {
        "处理器规格名": "麒麟 9000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,079,281",
        "Geekbench 6": "1262 / 3507",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3130 MHz",
        "GPU": "Mali-G78 MP24",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "score": 1894,
      "unit": "3DMark WLE 峰值分",
      "extra": 82,
      "stability": 82,
      "specs": {
        "处理器规格名": "麒麟 9020",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,383,793",
        "Geekbench 6": "1370 / 4446",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2500 MHz",
        "GPU": "Maleoon 920",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "苹果",
      "model": "A13",
      "score": 1884,
      "unit": "3DMark WLE 峰值分",
      "extra": 71.2,
      "stability": 71.2,
      "specs": {
        "处理器规格名": "A13 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "1,101,477",
        "Geekbench 6": "1748 / 4187",
        "CPU 组成": "6(2+4)",
        "核心频率": "2650 MHz",
        "GPU": "Apple A13 GPU",
        "综合评分": "55",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "三星",
      "model": "Exynos 2100",
      "score": 1770,
      "unit": "3DMark WLE 峰值分",
      "extra": 63.7,
      "stability": 63.7,
      "specs": {
        "处理器规格名": "猎户座 2100",
        "厂商": "Samsung (三星)",
        "AnTuTu 11": "1,049,711",
        "Geekbench 6": "1435 / 3555",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2900 MHz",
        "GPU": "Mali-G78 MP14",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "score": 1587,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.7,
      "stability": 99.7,
      "specs": {
        "处理器规格名": "天玑 8100",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,089,139",
        "Geekbench 6": "1139 / 3842",
        "CPU 组成": "8(4+4)",
        "核心频率": "2850 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "score": 1578,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.4,
      "stability": 99.4,
      "specs": {
        "处理器规格名": "麒麟 9010",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,177,196",
        "Geekbench 6": "1421 / 4323",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2300 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "score": 1554,
      "unit": "3DMark WLE 峰值分",
      "extra": 78.5,
      "stability": 78.5,
      "specs": {
        "处理器规格名": "骁龙 888",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,119,714",
        "Geekbench 6": "1488 / 3373",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 660",
        "综合评分": "47",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "score": 1539,
      "unit": "3DMark WLE 峰值分",
      "extra": 94.6,
      "stability": 94.6,
      "specs": {
        "处理器规格名": "麒麟 9000S",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "1,062,256",
        "Geekbench 6": "1325 / 4118",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2620 MHz",
        "GPU": "Maleoon 910",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "score": 1505,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.9,
      "stability": 98.9,
      "specs": {
        "处理器规格名": "天玑 8200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "1,221,748",
        "Geekbench 6": "1230 / 3297",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3100 MHz",
        "GPU": "Mali-G610 MP6",
        "综合评分": "46",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "微软 SQ1",
      "score": 1465,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.6,
      "stability": 98.6
    },
    {
      "brand": "苹果",
      "model": "A12(iPad)",
      "score": 1414,
      "unit": "3DMark WLE 峰值分",
      "extra": 77,
      "stability": 77,
      "specs": {
        "处理器规格名": "A12 Bionic",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "895,627",
        "Geekbench 6": "1338 / 2903",
        "CPU 组成": "6(2+4)",
        "核心频率": "2490 MHz",
        "GPU": "Apple A12 GPU",
        "综合评分": "45",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1200(8050)",
      "score": 1325,
      "unit": "3DMark WLE 峰值分",
      "extra": 60.5,
      "stability": 60.5,
      "specs": {
        "处理器规格名": "天玑 1200",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "960,724",
        "Geekbench 6": "1143 / 3353",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3000 MHz",
        "GPU": "Mali-G77 MP9",
        "综合评分": "41",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 870",
      "score": 1248,
      "unit": "3DMark WLE 峰值分",
      "extra": 90.3,
      "stability": 90.3,
      "specs": {
        "处理器规格名": "骁龙 870",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "1,010,069",
        "Geekbench 6": "1298 / 3520",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "3200 MHz",
        "GPU": "Adreno 650",
        "综合评分": "44",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "迅鲲 1300T",
      "score": 1228,
      "unit": "3DMark WLE 峰值分",
      "extra": 91.4,
      "stability": 91.4
    },
    {
      "brand": "华为",
      "model": "麒麟 9000SL",
      "score": 1212,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.5,
      "stability": 99.5
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WL",
      "score": 1208,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.6,
      "stability": 99.6
    },
    {
      "brand": "苹果",
      "model": "A10X",
      "score": 1135,
      "unit": "3DMark WLE 峰值分",
      "extra": 72.1,
      "stability": 72.1,
      "specs": {
        "处理器规格名": "A10 Fusion",
        "厂商": "Apple (苹果)",
        "AnTuTu 11": "516,981",
        "Geekbench 6": "882 / 1484",
        "CPU 组成": "4(2+2)",
        "核心频率": "2340 MHz",
        "GPU": "PowerVR GT7600",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 865",
      "score": 1124,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.4,
      "stability": 99.4,
      "specs": {
        "处理器规格名": "骁龙 865",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "976,177",
        "Geekbench 6": "1168 / 3431",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 650",
        "综合评分": "43",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 8000",
      "score": 1025,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.5,
      "stability": 99.5,
      "specs": {
        "处理器规格名": "麒麟 8000",
        "厂商": "HiSilicon (海思)",
        "AnTuTu 11": "829,838",
        "Geekbench 6": "962 / 2558",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "-",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 855",
      "score": 887,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.3,
      "stability": 99.3,
      "specs": {
        "处理器规格名": "骁龙 855",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "824,513",
        "Geekbench 6": "968 / 2731",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2840 MHz",
        "GPU": "Adreno 640",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "score": 842,
      "unit": "3DMark WLE 峰值分",
      "extra": 81,
      "stability": 81,
      "specs": {
        "处理器规格名": "骁龙 780G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "782,789",
        "Geekbench 6": "1051 / 2971",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7 Gen1",
      "score": 829,
      "unit": "3DMark WLE 峰值分",
      "extra": 97.2,
      "stability": 97.2,
      "specs": {
        "处理器规格名": "骁龙 7 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "840,330",
        "Geekbench 6": "1039 / 2885",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 644",
        "综合评分": "39",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "华为",
      "model": "麒麟 9000WM",
      "score": 812,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.7,
      "stability": 99.7
    },
    {
      "brand": "高通",
      "model": "骁龙 782G",
      "score": 806,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.9,
      "stability": 99.9,
      "specs": {
        "处理器规格名": "骁龙 782G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "806,420",
        "Geekbench 6": "1126 / 3034",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2700 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 7s Gen2",
      "score": 798,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.2,
      "stability": 99.2,
      "specs": {
        "处理器规格名": "骁龙 7s Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "794,638",
        "Geekbench 6": "1015 / 2687",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 710",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 820",
      "score": 741,
      "unit": "3DMark WLE 峰值分",
      "extra": 84.6,
      "stability": 84.6,
      "specs": {
        "处理器规格名": "天玑 820",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "609,659",
        "Geekbench 6": "839 / 2312",
        "CPU 组成": "8(4+4)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G57 MP5",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 778G",
      "score": 692,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.6,
      "stability": 99.6,
      "specs": {
        "处理器规格名": "骁龙 778G",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "781,542",
        "Geekbench 6": "1017 / 2943",
        "CPU 组成": "8(1+3+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 642",
        "综合评分": "38",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 1080",
      "score": 636,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.2,
      "stability": 99.2,
      "specs": {
        "处理器规格名": "天玑 1080",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "729,766",
        "Geekbench 6": "1032 / 2507",
        "CPU 组成": "8(2+6)",
        "核心频率": "2600 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 920",
      "score": 635,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.4,
      "stability": 99.4,
      "specs": {
        "处理器规格名": "天玑 920",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "750,481",
        "Geekbench 6": "936 / 2318",
        "CPU 组成": "8(2+6)",
        "核心频率": "2500 MHz",
        "GPU": "Mali-G68 MP4",
        "综合评分": "37",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 6 Gen1",
      "score": 613,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.5,
      "stability": 99.5,
      "specs": {
        "处理器规格名": "骁龙 6 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "736,675",
        "Geekbench 6": "935 / 2719",
        "CPU 组成": "8(4+4)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 710",
        "综合评分": "36",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T820",
      "score": 574,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.3,
      "stability": 98.3
    },
    {
      "brand": "紫光",
      "model": "展锐 T770",
      "score": 516,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.6,
      "stability": 99.6
    },
    {
      "brand": "高通",
      "model": "骁龙 845",
      "score": 511,
      "unit": "3DMark WLE 峰值分",
      "extra": 96.7,
      "stability": 96.7,
      "specs": {
        "处理器规格名": "骁龙 845",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "595,284",
        "Geekbench 6": "563 / 2006",
        "CPU 组成": "8(4+4)",
        "核心频率": "2800 MHz",
        "GPU": "Adreno 630",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "天玑 800U",
      "score": 483,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.6,
      "stability": 99.6,
      "specs": {
        "处理器规格名": "天玑 800U",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "551,706",
        "Geekbench 6": "752 / 1836",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP3",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T760",
      "score": 448,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.1,
      "stability": 99.1
    },
    {
      "brand": "联发科",
      "model": "天玑 810(6080)",
      "score": 369,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.9,
      "stability": 98.9,
      "specs": {
        "处理器规格名": "天玑 810",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "569,913",
        "Geekbench 6": "684 / 1900",
        "CPU 组成": "8(2+6)",
        "核心频率": "2400 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "31",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 695",
      "score": 361,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.4,
      "stability": 99.4,
      "specs": {
        "处理器规格名": "骁龙 695",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "592,015",
        "Geekbench 6": "905 / 2003",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 619",
        "综合评分": "33",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "联发科",
      "model": "曦力 G99",
      "score": 347,
      "unit": "3DMark WLE 峰值分",
      "extra": 99.1,
      "stability": 99.1
    },
    {
      "brand": "联发科",
      "model": "天玑 700(6020)",
      "score": 328,
      "unit": "3DMark WLE 峰值分",
      "extra": 97.6,
      "stability": 97.6,
      "specs": {
        "处理器规格名": "天玑 700",
        "厂商": "MediaTek (联发科)",
        "AnTuTu 11": "515,647",
        "Geekbench 6": "688 / 1794",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Mali-G57 MP2",
        "综合评分": "30",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen1",
      "score": 311,
      "unit": "3DMark WLE 峰值分",
      "extra": 99,
      "stability": 99,
      "specs": {
        "处理器规格名": "骁龙 4 Gen 1",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "521,686",
        "Geekbench 6": "852 / 2048",
        "CPU 组成": "8(2+6)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 619",
        "综合评分": "32",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "紫光",
      "model": "展锐 T765",
      "score": 307,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.7,
      "stability": 98.7
    },
    {
      "brand": "联发科",
      "model": "曦力 G85",
      "score": 183,
      "unit": "3DMark WLE 峰值分",
      "extra": 97.8,
      "stability": 97.8
    },
    {
      "brand": "高通",
      "model": "骁龙 4 Gen2",
      "score": 157,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.7,
      "stability": 98.7,
      "specs": {
        "处理器规格名": "骁龙 4 Gen 2",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "560,863",
        "Geekbench 6": "923 / 2249",
        "CPU 组成": "8(2+6)",
        "核心频率": "2200 MHz",
        "GPU": "Adreno 613",
        "综合评分": "34",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 680",
      "score": 122,
      "unit": "3DMark WLE 峰值分",
      "extra": 98.4,
      "stability": 98.4,
      "specs": {
        "处理器规格名": "骁龙 680",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "421,228",
        "Geekbench 6": "412 / 1410",
        "CPU 组成": "8(4+4)",
        "核心频率": "2400 MHz",
        "GPU": "Adreno 610",
        "综合评分": "28",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    },
    {
      "brand": "高通",
      "model": "骁龙 662",
      "score": 108,
      "unit": "3DMark WLE 峰值分",
      "extra": 96.3,
      "stability": 96.3,
      "specs": {
        "处理器规格名": "骁龙 662",
        "厂商": "Qualcomm (高通)",
        "AnTuTu 11": "320,666",
        "Geekbench 6": "339 / 1088",
        "CPU 组成": "8(4+4)",
        "核心频率": "2000 MHz",
        "GPU": "Adreno 610",
        "综合评分": "24",
        "规格来源": "硬件性能排行榜（top.atechyun.com/soc，2026-08-05）"
      }
    }
  ],
  "desktopCpu": [
    {
      "brand": "AMD",
      "model": "R9 9950X3D2 PBO",
      "score": 45016,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "200W",
        "三级+二级缓存": "192+16MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9950X PBO",
      "score": 44489,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 7 270K Plus",
      "score": 44417,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 24 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "36+40MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D2",
      "score": 44294,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "200W",
        "三级+二级缓存": "192+16MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D PBO",
      "score": 44203,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "128+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 9 285K",
      "score": 43176,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 24 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "36+40MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-14900KS",
      "score": 42851,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 32 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "150W",
        "三级+二级缓存": "36+32MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-14900K/KF",
      "score": 42217,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 32 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "36+32MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9950X3D",
      "score": 41732,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "128+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-13900KS",
      "score": 41196,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 32 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "150W",
        "三级+二级缓存": "36+32MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9950X",
      "score": 41168,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-13900K/KF",
      "score": 40779,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "24 核 32 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "36+32MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7950X PBO",
      "score": 39352,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+16MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7950X",
      "score": 38514,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+16MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7950X3D PBO",
      "score": 36792,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W",
        "三级+二级缓存": "128+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 7 265K",
      "score": 36324,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "20 核 20 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "36+30MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7950X3D",
      "score": 35996,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W",
        "三级+二级缓存": "128+16MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-14700K/KF",
      "score": 35583,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "20 核 28 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "33+28MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9900X PBO",
      "score": 34935,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "64+12MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 250K Plus",
      "score": 32431,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "14 核 14 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "30+30MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 9900X",
      "score": 32374,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "64+12MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-13700K/KF",
      "score": 30819,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 24 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "30+24MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7900X PBO",
      "score": 30145,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+12MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 5950X PBO",
      "score": 29771,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "64+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 7900X",
      "score": 29358,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "170W",
        "三级+二级缓存": "64+12MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 5950X",
      "score": 29118,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 32 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "64+8MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-12900KS",
      "score": 28983,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 24 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "150W",
        "三级+二级缓存": "30+24MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-12900K/KF",
      "score": 27853,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "16 核 24 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "30+24MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 245K",
      "score": 25392,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "14 核 14 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "24+26MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-14600K/KF",
      "score": 24858,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "24+20MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-13600K/KF",
      "score": 24359,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "24+20MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9700X PBO",
      "score": 24297,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9850X3D PBO",
      "score": 24127,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 5900X PBO",
      "score": 23548,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "64+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9800X3D PBO",
      "score": 23327,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9850X3D",
      "score": 23257,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9800X3D",
      "score": 22965,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-12700K/KF",
      "score": 22921,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "12 核 20 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "25+12MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R9 5900X",
      "score": 22878,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "12 核 24 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "64+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 7700X PBO",
      "score": 20543,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 9700X",
      "score": 20455,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 7700X",
      "score": 19962,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 7800X3D PBO",
      "score": 18492,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 7800X3D",
      "score": 18044,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+8MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 9600X PBO",
      "score": 17965,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "Intel",
      "model": "Ultra 5 230F",
      "score": 17953,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10 核 10 线程",
        "接口": "LGA 1851",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "24+22MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-12600K/KF",
      "score": 17522,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "20+9.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-14490F",
      "score": 17111,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "24+9.5MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 9500F PBO",
      "score": 17080,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-10900K",
      "score": 16568,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "见原图规格表",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "20+2.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-13490F",
      "score": 16553,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "24+9.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-13400F",
      "score": 16180,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "20+9.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-14400F",
      "score": 16152,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "10-14 核混合架构（按原图型号核对）",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "20+9.5MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 9600X",
      "score": 16023,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 9500F",
      "score": 15902,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5800X",
      "score": 15762,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5800X PBO",
      "score": 15681,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+4MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-11900K",
      "score": 15537,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "16+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 7600X PBO",
      "score": 15462,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5700X PBO",
      "score": 15336,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 7600X",
      "score": 15122,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-11700K",
      "score": 14982,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "16+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5800X3D",
      "score": 14487,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5800X3D PBO",
      "score": 14483,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 7500F PBO",
      "score": 14307,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 7500F",
      "score": 13896,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM5",
        "内存支持": "DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+6MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5700X",
      "score": 13560,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5700X3D PBO",
      "score": 13498,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+4MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 5700X3D",
      "score": 13479,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "120W / 105W（按具体型号核对）",
        "三级+二级缓存": "96+4MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-10700K",
      "score": 12690,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W",
        "三级+二级缓存": "16+2MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R7 3700X",
      "score": 12673,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+4MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i9-9900K",
      "score": 12629,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 16 线程",
        "接口": "LGA 1151",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "95W",
        "三级+二级缓存": "16+2MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-12490F",
      "score": 12443,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "20+7.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-12400F",
      "score": 12334,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "18+7.5MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5600 PBO",
      "score": 11295,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+3MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-11600K",
      "score": 11171,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "12+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5600GT",
      "score": 10961,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "16+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5600GT PBO",
      "score": 10916,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "16+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5600",
      "score": 10838,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5500 PBO",
      "score": 10535,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "16+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5500",
      "score": 10511,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "16+3MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-11400",
      "score": 10346,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "12+1.5MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5500X3D",
      "score": 10035,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "96+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 5500X3D PBO",
      "score": 9953,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "105W",
        "三级+二级缓存": "96+3MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 3600X",
      "score": 9631,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+3MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-10600K",
      "score": 9616,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "125W"
      }
    },
    {
      "brand": "Intel",
      "model": "i7-9700K",
      "score": 9573,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "8 核 8 线程",
        "接口": "LGA 1151",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "95W",
        "三级+二级缓存": "12+2MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R5 3600",
      "score": 9130,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "32+3MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i3-14100F",
      "score": 8985,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "4 核 8 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "58W",
        "三级+二级缓存": "12+5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i3-13100F",
      "score": 8893,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "4 核 8 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "58W",
        "三级+二级缓存": "12+5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i3-12100F",
      "score": 8471,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "4 核 8 线程",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "58W",
        "三级+二级缓存": "12+5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-10400",
      "score": 7973,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 12 线程",
        "接口": "LGA 1200",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "12+1.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-9600K",
      "score": 6678,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 6 线程",
        "接口": "LGA 1151",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "95W",
        "三级+二级缓存": "9+1.5MB"
      }
    },
    {
      "brand": "Intel",
      "model": "i5-9400F",
      "score": 6601,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "6 核 6 线程",
        "接口": "LGA 1151",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "9+1.5MB"
      }
    },
    {
      "brand": "AMD",
      "model": "R3 3300X",
      "score": 6503,
      "unit": "CineBench R23 多核分",
      "specs": {
        "平台类型": "台式机 CPU",
        "超频/模式": "默认/非 PBO",
        "核心/线程": "4 核 8 线程",
        "接口": "AM4",
        "内存支持": "DDR4",
        "规格来源": "台式CPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "TDP 功耗": "65W",
        "三级+二级缓存": "16+2MB"
      }
    }
  ],
  "desktopGpu": [
    {
      "brand": "NVIDIA",
      "model": "RTX 5090D",
      "score": 48733,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB202",
        "显存规格": "32GB GDDR7",
        "TDP 功耗": "575W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "21760",
        "显存位宽/速率": "512bit / 28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5090D V2",
      "score": 47786,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB202",
        "显存规格": "24GB GDDR7",
        "TDP 功耗": "575W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "21760",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4090",
      "score": 36823,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD102",
        "显存规格": "24GB GDDR6X",
        "TDP 功耗": "450W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "16384",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4090D",
      "score": 34736,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD102",
        "显存规格": "24GB GDDR6X",
        "TDP 功耗": "425W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "14592",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5080",
      "score": 32281,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB203 / GB205",
        "显存规格": "16GB",
        "TDP 功耗": "360W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "10752",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7900 XTX",
      "score": 31222,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 31",
        "显存规格": "24GB GDDR6",
        "TDP 功耗": "355W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "6144",
        "显存位宽/速率": "384bit / 20Gbps"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 9070 XT",
      "score": 30683,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 48",
        "显存规格": "12GB",
        "TDP 功耗": "304W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4096",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4080 Super",
      "score": 29132,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD103",
        "显存规格": "16GB",
        "TDP 功耗": "304W / 320W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "10240",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4080",
      "score": 28225,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD103",
        "显存规格": "16GB",
        "TDP 功耗": "304W / 320W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "9728",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7900 XT",
      "score": 27981,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 31",
        "显存规格": "20GB GDDR6",
        "TDP 功耗": "315W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5376",
        "显存位宽/速率": "384bit / 20Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070 Ti",
      "score": 27853,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB203 / GB205",
        "显存规格": "12GB",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "8960",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 9070",
      "score": 26765,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 48",
        "显存规格": "12GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3584",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Ti Super",
      "score": 24825,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD104",
        "显存规格": "16GB",
        "TDP 功耗": "285W / 290W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "8448",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Ti",
      "score": 23159,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD104",
        "显存规格": "12GB",
        "TDP 功耗": "285W / 290W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "7680",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3090 Ti",
      "score": 22435,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA102",
        "显存规格": "24GB GDDR6X",
        "TDP 功耗": "450W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "10752",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5070",
      "score": 22387,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB203 / GB205",
        "显存规格": "见原图规格表",
        "TDP 功耗": "250W / 300W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "6144"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6950 XT",
      "score": 22358,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "见原图规格表",
        "TDP 功耗": "335W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5120",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 9070 GRE",
      "score": 22357,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 48",
        "显存规格": "见原图规格表",
        "TDP 功耗": "220W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3072",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070 Super",
      "score": 21452,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD104",
        "显存规格": "12GB",
        "TDP 功耗": "220W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "7168",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7900 GRE",
      "score": 21335,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 31",
        "显存规格": "16GB",
        "TDP 功耗": "260W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5120",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6900 XT 新",
      "score": 20700,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5120",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3090",
      "score": 20277,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA102",
        "显存规格": "24GB GDDR6X",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "10496",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7800 XT",
      "score": 20216,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 32",
        "显存规格": "16GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3840",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6800 XT 新",
      "score": 20102,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4608",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 Ti",
      "score": 19781,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA102",
        "显存规格": "见原图规格表",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "10240",
        "显存位宽/速率": "384bit / 21-28Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 12G",
      "score": 18676,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA102",
        "显存规格": "12GB（按原图显存规格列核对）",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "8960"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6900 XT 首发",
      "score": 18528,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5120",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4070",
      "score": 18157,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD104",
        "显存规格": "12GB",
        "TDP 功耗": "200W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5888",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6800 XT 首发",
      "score": 17424,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "300W / 350W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4608",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 10G",
      "score": 17224,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA102",
        "显存规格": "10GB（按原图显存规格列核对）",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "8704",
        "显存位宽/速率": "320bit / 19Gbps"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7700 XT",
      "score": 17081,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 32",
        "显存规格": "见原图规格表",
        "TDP 功耗": "245W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3456",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6800 新",
      "score": 16584,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3840",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060 Ti 16G",
      "score": 16253,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB206",
        "显存规格": "16GB（按原图显存规格列核对）",
        "TDP 功耗": "180W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4608",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 9060 XT 16G",
      "score": 16242,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 44",
        "显存规格": "16GB（按原图显存规格列核对）",
        "TDP 功耗": "160W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 9060 XT 8G",
      "score": 16213,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 44",
        "显存规格": "8GB（按原图显存规格列核对）",
        "TDP 功耗": "150W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060 Ti 8G",
      "score": 16146,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB206",
        "显存规格": "8GB（按原图显存规格列核对）",
        "TDP 功耗": "180W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4608",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Ti 新",
      "score": 15368,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU102",
        "显存规格": "8GB",
        "TDP 功耗": "260W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4352",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc B580",
      "score": 14941,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Battlemage / BMG",
        "显存规格": "12GB",
        "TDP 功耗": "190W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6800 首发",
      "score": 14893,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 21",
        "显存规格": "16GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3840",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070 Ti",
      "score": 14768,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA104",
        "显存规格": "8GB",
        "TDP 功耗": "285W / 290W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "6144",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Ti 首发",
      "score": 13857,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU102",
        "显存规格": "8GB",
        "TDP 功耗": "260W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4352",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5060",
      "score": 13853,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GB206",
        "显存规格": "见原图规格表",
        "TDP 功耗": "145W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3840",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070",
      "score": 13789,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA104",
        "显存规格": "8GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "5888",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc A770 8G",
      "score": 13722,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Alchemist / ACM",
        "显存规格": "8GB（按原图显存规格列核对）",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4096",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc A770 16G",
      "score": 13666,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Alchemist / ACM",
        "显存规格": "16GB（按原图显存规格列核对）",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4096",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060 Ti 16G",
      "score": 13595,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD106 / AD107",
        "显存规格": "16GB（按原图显存规格列核对）",
        "TDP 功耗": "165W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4352",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6750 XT",
      "score": 13541,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "12GB",
        "TDP 功耗": "250W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060 Ti 8G",
      "score": 13539,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD106 / AD107",
        "显存规格": "8GB（按原图显存规格列核对）",
        "TDP 功耗": "160W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4352",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6750 GRE 12G",
      "score": 13014,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "12GB（按原图显存规格列核对）",
        "TDP 功耗": "230W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6700 XT 新",
      "score": 12979,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "12GB",
        "TDP 功耗": "230W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc A750",
      "score": 12770,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Alchemist / ACM",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3584",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc B570",
      "score": 12648,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Battlemage / BMG",
        "显存规格": "10GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2304",
        "显存位宽/速率": "160bit / 19Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3060 Ti G6X",
      "score": 12627,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA104",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4864"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6700 XT 首发",
      "score": 11897,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "12GB",
        "TDP 功耗": "230W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Super",
      "score": 11804,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "8GB",
        "TDP 功耗": "260W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3072",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3060 Ti",
      "score": 11751,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA104",
        "显存规格": "8GB",
        "TDP 功耗": "200W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "4864"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7650 GRE",
      "score": 11218,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "见原图规格表",
        "显存规格": "见原图规格表",
        "TDP 功耗": "170W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6750 GRE 10G",
      "score": 11136,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "10GB（按原图显存规格列核对）",
        "TDP 功耗": "170W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2304",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080",
      "score": 10936,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2944",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 7600",
      "score": 10923,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "见原图规格表",
        "显存规格": "8GB",
        "TDP 功耗": "165W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4060",
      "score": 10644,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "AD106 / AD107",
        "显存规格": "8GB",
        "TDP 功耗": "115W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3072",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2070 Super",
      "score": 10624,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "8GB",
        "TDP 功耗": "215W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5050",
      "score": 10247,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Blackwell / GB 系列",
        "显存规格": "见原图规格表",
        "TDP 功耗": "130W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc A580",
      "score": 10241,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Alchemist / ACM",
        "显存规格": "8GB",
        "TDP 功耗": "185W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3072",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1080 Ti",
      "score": 10034,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP104",
        "显存规格": "8GB",
        "TDP 功耗": "250W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3584",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6650 XT",
      "score": 9975,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "8GB",
        "TDP 功耗": "180W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 5700 XT 新",
      "score": 9864,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 10",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6600 XT",
      "score": 9454,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 22 / Navi 23",
        "显存规格": "8GB",
        "TDP 功耗": "160W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3060 12G",
      "score": 8972,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA106",
        "显存规格": "12GB（按原图显存规格列核对）",
        "TDP 功耗": "170W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3584",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2070",
      "score": 8961,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "8GB",
        "TDP 功耗": "185W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2304"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 5700 XT 首发",
      "score": 8850,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 10",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2060 Super",
      "score": 8745,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "6GB",
        "TDP 功耗": "175W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2176",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2060",
      "score": 7631,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU104 / TU106",
        "显存规格": "6GB",
        "TDP 功耗": "160W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1920",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1080",
      "score": 7485,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP104",
        "显存规格": "8GB",
        "TDP 功耗": "180W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3060 8G",
      "score": 7403,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA106",
        "显存规格": "8GB（按原图显存规格列核对）",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "3584"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1070 Ti",
      "score": 6811,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP104",
        "显存规格": "8GB",
        "TDP 功耗": "180W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2432",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1660 Ti",
      "score": 6401,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU116 / TU117",
        "显存规格": "6GB",
        "TDP 功耗": "120W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1536",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1070",
      "score": 6383,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP104",
        "显存规格": "8GB",
        "TDP 功耗": "150W / 107W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1920",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3050",
      "score": 6367,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GA106",
        "显存规格": "8GB",
        "TDP 功耗": "130W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2560",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1660 Super",
      "score": 6053,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU116 / TU117",
        "显存规格": "6GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1408",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1660",
      "score": 5449,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU116 / TU117",
        "显存规格": "6GB",
        "TDP 功耗": "120W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1408",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 6500 XT",
      "score": 5053,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Navi 24",
        "显存规格": "见原图规格表",
        "TDP 功耗": "150W / 107W（按具体型号核对）",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1024",
        "显存位宽/速率": "64bit / 18Gbps"
      }
    },
    {
      "brand": "Intel",
      "model": "Arc A380",
      "score": 4961,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Alchemist / ACM",
        "显存规格": "6GB",
        "TDP 功耗": "见原图规格表",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1024",
        "显存位宽/速率": "96bit / 15.5Gbps"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1650 Super",
      "score": 4725,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU116 / TU117",
        "显存规格": "4GB",
        "TDP 功耗": "100W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1280",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 590",
      "score": 4511,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Polaris 20 / 30",
        "显存规格": "8GB",
        "TDP 功耗": "225W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2304",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 580",
      "score": 4480,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Polaris 20 / 30",
        "显存规格": "8GB",
        "TDP 功耗": "185W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2304",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1060",
      "score": 4183,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP106",
        "显存规格": "6GB",
        "TDP 功耗": "120W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "1280",
        "显存位宽/速率": "192bit（速率见原图）"
      }
    },
    {
      "brand": "AMD",
      "model": "RX 580 2048SP",
      "score": 3888,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "Polaris 20 / 30",
        "显存规格": "8GB",
        "TDP 功耗": "150W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "2048",
        "显存位宽/速率": "256bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1650",
      "score": 3699,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "TU116 / TU117",
        "显存规格": "4GB",
        "TDP 功耗": "75W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "896",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1050 Ti",
      "score": 2330,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP107",
        "显存规格": "4GB",
        "TDP 功耗": "75W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "768",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1050",
      "score": 1820,
      "unit": "3DMark Time Spy DX12 图形分",
      "specs": {
        "平台类型": "台式机独立 GPU",
        "架构/核心代号": "GP107",
        "显存规格": "2GB",
        "TDP 功耗": "75W",
        "规格来源": "台式GPU.jpg（B 站 UP 主：硬核搞机宅，2026-08-01）",
        "流处理器 / CUDA": "640",
        "显存位宽/速率": "128bit（速率见原图）"
      }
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
