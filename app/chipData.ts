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
        "大核/小核睿频": "6.2GHz / 4.5GHz",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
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
        "大核/小核睿频": "6.0GHz / 4.4GHz",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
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
        "大核/小核睿频": "6.0GHz / 4.3GHz",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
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
        "大核/小核睿频": "5.8GHz / 4.3GHz",
        "接口": "LGA 1700",
        "内存支持": "DDR4 / DDR5",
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
        "流处理器 / CUDA": "640",
        "显存位宽/速率": "128bit（速率见原图）"
      }
    }
  ],
  "mobileCpuCurves": [
    {
      "brand": "苹果",
      "model": "A19",
      "points": [
        {
          "x": 1.99,
          "y": 4423
        },
        {
          "x": 11.65,
          "y": 10308
        }
      ],
      "efficiency": 1553.7,
      "bestEfficiency": 2222.6,
      "peak": 10308,
      "sweetSpotPower": 2
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "points": [
        {
          "x": 2.32,
          "y": 4381
        },
        {
          "x": 12.14,
          "y": 11055
        }
      ],
      "efficiency": 1399.5,
      "bestEfficiency": 1888.4,
      "peak": 11055,
      "sweetSpotPower": 2.3
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "points": [
        {
          "x": 1.49,
          "y": 2965
        },
        {
          "x": 13.73,
          "y": 7864
        }
      ],
      "efficiency": 1281.3,
      "bestEfficiency": 1989.9,
      "peak": 7864,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "苹果",
      "model": "A16",
      "points": [
        {
          "x": 1.64,
          "y": 2881
        },
        {
          "x": 10.44,
          "y": 7271
        }
      ],
      "efficiency": 1226.6,
      "bestEfficiency": 1756.7,
      "peak": 7271,
      "sweetSpotPower": 1.6
    },
    {
      "brand": "联发科",
      "model": "天玑 9400 (8533)",
      "points": [
        {
          "x": 2.56,
          "y": 4140
        },
        {
          "x": 3.21,
          "y": 4949
        },
        {
          "x": 17.84,
          "y": 9017
        }
      ],
      "efficiency": 1221.5,
      "bestEfficiency": 1617.2,
      "peak": 9017,
      "sweetSpotPower": 2.6
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "points": [
        {
          "x": 2.61,
          "y": 4172
        },
        {
          "x": 11.86,
          "y": 9377
        }
      ],
      "efficiency": 1194.6,
      "bestEfficiency": 1598.5,
      "peak": 9377,
      "sweetSpotPower": 2.6
    },
    {
      "brand": "苹果",
      "model": "A18",
      "points": [
        {
          "x": 2.48,
          "y": 3920
        },
        {
          "x": 11.75,
          "y": 9018
        }
      ],
      "efficiency": 1174.1,
      "bestEfficiency": 1580.6,
      "peak": 9018,
      "sweetSpotPower": 2.5
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "points": [
        {
          "x": 0.89,
          "y": 2067
        },
        {
          "x": 1.16,
          "y": 2411
        },
        {
          "x": 1.56,
          "y": 2919
        },
        {
          "x": 1.82,
          "y": 3252
        },
        {
          "x": 2.23,
          "y": 3740
        },
        {
          "x": 2.49,
          "y": 4057
        },
        {
          "x": 2.76,
          "y": 4366
        },
        {
          "x": 3.16,
          "y": 4812
        },
        {
          "x": 3.43,
          "y": 5098
        },
        {
          "x": 3.83,
          "y": 5509
        },
        {
          "x": 4.09,
          "y": 5769
        },
        {
          "x": 4.5,
          "y": 6141
        },
        {
          "x": 4.76,
          "y": 6374
        },
        {
          "x": 5.03,
          "y": 6598
        },
        {
          "x": 5.43,
          "y": 6912
        },
        {
          "x": 5.7,
          "y": 7109
        },
        {
          "x": 6.1,
          "y": 7384
        },
        {
          "x": 6.36,
          "y": 7555
        },
        {
          "x": 6.63,
          "y": 7717
        },
        {
          "x": 7.03,
          "y": 7941
        },
        {
          "x": 7.3,
          "y": 8080
        },
        {
          "x": 7.7,
          "y": 8272
        },
        {
          "x": 7.97,
          "y": 8390
        },
        {
          "x": 8.37,
          "y": 8553
        },
        {
          "x": 8.64,
          "y": 8653
        },
        {
          "x": 8.9,
          "y": 8746
        },
        {
          "x": 9.3,
          "y": 8874
        },
        {
          "x": 9.57,
          "y": 8952
        },
        {
          "x": 9.97,
          "y": 9059
        },
        {
          "x": 10.24,
          "y": 9125
        },
        {
          "x": 10.5,
          "y": 9185
        },
        {
          "x": 10.91,
          "y": 9268
        },
        {
          "x": 11.17,
          "y": 9319
        },
        {
          "x": 11.57,
          "y": 9388
        },
        {
          "x": 11.84,
          "y": 9429
        },
        {
          "x": 12.24,
          "y": 9486
        },
        {
          "x": 12.51,
          "y": 9521
        },
        {
          "x": 12.77,
          "y": 9553
        },
        {
          "x": 13.18,
          "y": 9596
        },
        {
          "x": 13.44,
          "y": 9623
        },
        {
          "x": 13.84,
          "y": 9658
        },
        {
          "x": 14.11,
          "y": 9680
        }
      ],
      "efficiency": 1172.4,
      "bestEfficiency": 2322.5,
      "peak": 9680,
      "sweetSpotPower": 0.9
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "points": [
        {
          "x": 1.26,
          "y": 1366
        },
        {
          "x": 1.41,
          "y": 1679
        },
        {
          "x": 1.64,
          "y": 2118
        },
        {
          "x": 1.79,
          "y": 2391
        },
        {
          "x": 2.01,
          "y": 2775
        },
        {
          "x": 2.17,
          "y": 3013
        },
        {
          "x": 2.32,
          "y": 3240
        },
        {
          "x": 2.54,
          "y": 3557
        },
        {
          "x": 2.69,
          "y": 3754
        },
        {
          "x": 2.92,
          "y": 4031
        },
        {
          "x": 3.07,
          "y": 4203
        },
        {
          "x": 3.3,
          "y": 4445
        },
        {
          "x": 3.45,
          "y": 4595
        },
        {
          "x": 3.6,
          "y": 4738
        },
        {
          "x": 3.83,
          "y": 4938
        },
        {
          "x": 3.98,
          "y": 5062
        },
        {
          "x": 4.2,
          "y": 5237
        },
        {
          "x": 4.35,
          "y": 5346
        },
        {
          "x": 4.5,
          "y": 5449
        },
        {
          "x": 4.73,
          "y": 5593
        },
        {
          "x": 4.88,
          "y": 5683
        },
        {
          "x": 5.11,
          "y": 5809
        },
        {
          "x": 5.26,
          "y": 5887
        },
        {
          "x": 5.49,
          "y": 5997
        },
        {
          "x": 5.64,
          "y": 6066
        },
        {
          "x": 5.79,
          "y": 6131
        },
        {
          "x": 6.01,
          "y": 6222
        },
        {
          "x": 6.16,
          "y": 6279
        },
        {
          "x": 6.39,
          "y": 6358
        },
        {
          "x": 6.54,
          "y": 6407
        },
        {
          "x": 6.69,
          "y": 6454
        },
        {
          "x": 6.92,
          "y": 6520
        },
        {
          "x": 7.07,
          "y": 6561
        },
        {
          "x": 7.3,
          "y": 6618
        },
        {
          "x": 7.45,
          "y": 6654
        },
        {
          "x": 7.67,
          "y": 6704
        },
        {
          "x": 7.82,
          "y": 6735
        },
        {
          "x": 7.98,
          "y": 6765
        },
        {
          "x": 8.2,
          "y": 6806
        },
        {
          "x": 8.35,
          "y": 6832
        },
        {
          "x": 8.58,
          "y": 6868
        },
        {
          "x": 8.73,
          "y": 6891
        }
      ],
      "efficiency": 1123.1,
      "bestEfficiency": 1400.4,
      "peak": 6891,
      "sweetSpotPower": 2.5
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "points": [
        {
          "x": 1.51,
          "y": 2363
        },
        {
          "x": 1.7,
          "y": 2605
        },
        {
          "x": 1.98,
          "y": 2949
        },
        {
          "x": 2.17,
          "y": 3167
        },
        {
          "x": 2.46,
          "y": 3476
        },
        {
          "x": 2.65,
          "y": 3671
        },
        {
          "x": 2.84,
          "y": 3859
        },
        {
          "x": 3.12,
          "y": 4125
        },
        {
          "x": 3.31,
          "y": 4293
        },
        {
          "x": 3.6,
          "y": 4533
        },
        {
          "x": 3.79,
          "y": 4684
        },
        {
          "x": 4.07,
          "y": 4899
        },
        {
          "x": 4.26,
          "y": 5035
        },
        {
          "x": 4.45,
          "y": 5166
        },
        {
          "x": 4.73,
          "y": 5351
        },
        {
          "x": 4.92,
          "y": 5468
        },
        {
          "x": 5.21,
          "y": 5635
        },
        {
          "x": 5.4,
          "y": 5740
        },
        {
          "x": 5.59,
          "y": 5841
        },
        {
          "x": 5.87,
          "y": 5985
        },
        {
          "x": 6.06,
          "y": 6075
        },
        {
          "x": 6.35,
          "y": 6204
        },
        {
          "x": 6.54,
          "y": 6286
        },
        {
          "x": 6.82,
          "y": 6402
        },
        {
          "x": 7.01,
          "y": 6475
        },
        {
          "x": 7.2,
          "y": 6545
        },
        {
          "x": 7.49,
          "y": 6645
        },
        {
          "x": 7.68,
          "y": 6708
        },
        {
          "x": 7.96,
          "y": 6798
        },
        {
          "x": 8.15,
          "y": 6854
        },
        {
          "x": 8.34,
          "y": 6909
        },
        {
          "x": 8.62,
          "y": 6986
        },
        {
          "x": 8.81,
          "y": 7035
        },
        {
          "x": 9.1,
          "y": 7104
        },
        {
          "x": 9.29,
          "y": 7148
        },
        {
          "x": 9.57,
          "y": 7210
        },
        {
          "x": 9.76,
          "y": 7250
        },
        {
          "x": 9.95,
          "y": 7288
        },
        {
          "x": 10.24,
          "y": 7341
        },
        {
          "x": 10.43,
          "y": 7375
        },
        {
          "x": 10.71,
          "y": 7424
        },
        {
          "x": 10.9,
          "y": 7454
        }
      ],
      "efficiency": 1035.7,
      "bestEfficiency": 1564.9,
      "peak": 7454,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "points": [
        {
          "x": 1.54,
          "y": 2179
        },
        {
          "x": 1.91,
          "y": 2800
        },
        {
          "x": 2.47,
          "y": 3663
        },
        {
          "x": 2.85,
          "y": 4196
        },
        {
          "x": 3.4,
          "y": 4938
        },
        {
          "x": 3.78,
          "y": 5397
        },
        {
          "x": 4.15,
          "y": 5829
        },
        {
          "x": 4.71,
          "y": 6429
        },
        {
          "x": 5.08,
          "y": 6800
        },
        {
          "x": 5.64,
          "y": 7316
        },
        {
          "x": 6.02,
          "y": 7635
        },
        {
          "x": 6.57,
          "y": 8079
        },
        {
          "x": 6.95,
          "y": 8353
        },
        {
          "x": 7.32,
          "y": 8611
        },
        {
          "x": 7.88,
          "y": 8970
        },
        {
          "x": 8.25,
          "y": 9192
        },
        {
          "x": 8.81,
          "y": 9501
        },
        {
          "x": 9.19,
          "y": 9692
        },
        {
          "x": 9.56,
          "y": 9871
        },
        {
          "x": 10.12,
          "y": 10121
        },
        {
          "x": 10.49,
          "y": 10275
        },
        {
          "x": 11.05,
          "y": 10490
        },
        {
          "x": 11.42,
          "y": 10622
        },
        {
          "x": 11.98,
          "y": 10807
        },
        {
          "x": 12.35,
          "y": 10921
        },
        {
          "x": 12.73,
          "y": 11028
        },
        {
          "x": 13.29,
          "y": 11177
        },
        {
          "x": 13.66,
          "y": 11270
        },
        {
          "x": 14.22,
          "y": 11398
        },
        {
          "x": 14.59,
          "y": 11477
        },
        {
          "x": 14.97,
          "y": 11552
        },
        {
          "x": 15.52,
          "y": 11656
        },
        {
          "x": 15.9,
          "y": 11720
        },
        {
          "x": 16.46,
          "y": 11809
        },
        {
          "x": 16.83,
          "y": 11864
        },
        {
          "x": 17.39,
          "y": 11941
        },
        {
          "x": 17.76,
          "y": 11988
        },
        {
          "x": 18.14,
          "y": 12033
        },
        {
          "x": 18.69,
          "y": 12095
        },
        {
          "x": 19.07,
          "y": 12133
        },
        {
          "x": 19.63,
          "y": 12187
        },
        {
          "x": 20,
          "y": 12220
        }
      ],
      "efficiency": 1009.6,
      "bestEfficiency": 1483,
      "peak": 12220,
      "sweetSpotPower": 2.5
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "points": [
        {
          "x": 1.26,
          "y": 1783
        },
        {
          "x": 1.58,
          "y": 2344
        },
        {
          "x": 2.07,
          "y": 3119
        },
        {
          "x": 2.4,
          "y": 3595
        },
        {
          "x": 2.88,
          "y": 4253
        },
        {
          "x": 3.21,
          "y": 4658
        },
        {
          "x": 3.53,
          "y": 5036
        },
        {
          "x": 4.02,
          "y": 5560
        },
        {
          "x": 4.35,
          "y": 5881
        },
        {
          "x": 4.83,
          "y": 6325
        },
        {
          "x": 5.16,
          "y": 6598
        },
        {
          "x": 5.65,
          "y": 6975
        },
        {
          "x": 5.97,
          "y": 7207
        },
        {
          "x": 6.3,
          "y": 7424
        },
        {
          "x": 6.78,
          "y": 7724
        },
        {
          "x": 7.11,
          "y": 7908
        },
        {
          "x": 7.59,
          "y": 8162
        },
        {
          "x": 7.92,
          "y": 8319
        },
        {
          "x": 8.24,
          "y": 8465
        },
        {
          "x": 8.73,
          "y": 8667
        },
        {
          "x": 9.06,
          "y": 8792
        },
        {
          "x": 9.54,
          "y": 8963
        },
        {
          "x": 9.87,
          "y": 9069
        },
        {
          "x": 10.36,
          "y": 9215
        },
        {
          "x": 10.68,
          "y": 9304
        },
        {
          "x": 11.01,
          "y": 9388
        },
        {
          "x": 11.49,
          "y": 9504
        },
        {
          "x": 11.82,
          "y": 9575
        },
        {
          "x": 12.3,
          "y": 9674
        },
        {
          "x": 12.63,
          "y": 9734
        },
        {
          "x": 12.95,
          "y": 9791
        },
        {
          "x": 13.44,
          "y": 9869
        },
        {
          "x": 13.77,
          "y": 9917
        },
        {
          "x": 14.25,
          "y": 9983
        },
        {
          "x": 14.58,
          "y": 10024
        },
        {
          "x": 15.07,
          "y": 10080
        },
        {
          "x": 15.39,
          "y": 10115
        },
        {
          "x": 15.72,
          "y": 10147
        },
        {
          "x": 16.2,
          "y": 10192
        },
        {
          "x": 16.53,
          "y": 10220
        },
        {
          "x": 17.02,
          "y": 10258
        },
        {
          "x": 17.34,
          "y": 10281
        }
      ],
      "efficiency": 1005.9,
      "bestEfficiency": 1506.8,
      "peak": 10281,
      "sweetSpotPower": 2.1
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite (8533)",
      "points": [
        {
          "x": 1.46,
          "y": 2385
        },
        {
          "x": 1.77,
          "y": 2854
        },
        {
          "x": 2.23,
          "y": 3505
        },
        {
          "x": 2.54,
          "y": 3907
        },
        {
          "x": 3,
          "y": 4465
        },
        {
          "x": 3.3,
          "y": 4809
        },
        {
          "x": 3.61,
          "y": 5132
        },
        {
          "x": 4.07,
          "y": 5581
        },
        {
          "x": 4.38,
          "y": 5857
        },
        {
          "x": 4.84,
          "y": 6242
        },
        {
          "x": 5.15,
          "y": 6479
        },
        {
          "x": 5.61,
          "y": 6808
        },
        {
          "x": 5.92,
          "y": 7011
        },
        {
          "x": 6.23,
          "y": 7202
        },
        {
          "x": 6.69,
          "y": 7467
        },
        {
          "x": 6.99,
          "y": 7630
        },
        {
          "x": 7.46,
          "y": 7857
        },
        {
          "x": 7.76,
          "y": 7997
        },
        {
          "x": 8.07,
          "y": 8128
        },
        {
          "x": 8.53,
          "y": 8311
        },
        {
          "x": 8.84,
          "y": 8424
        },
        {
          "x": 9.3,
          "y": 8580
        },
        {
          "x": 9.61,
          "y": 8676
        },
        {
          "x": 10.07,
          "y": 8810
        },
        {
          "x": 10.38,
          "y": 8893
        },
        {
          "x": 10.68,
          "y": 8970
        },
        {
          "x": 11.15,
          "y": 9078
        },
        {
          "x": 11.45,
          "y": 9145
        },
        {
          "x": 11.91,
          "y": 9237
        },
        {
          "x": 12.22,
          "y": 9294
        },
        {
          "x": 12.53,
          "y": 9347
        },
        {
          "x": 12.99,
          "y": 9421
        },
        {
          "x": 13.3,
          "y": 9467
        },
        {
          "x": 13.76,
          "y": 9531
        },
        {
          "x": 14.07,
          "y": 9570
        },
        {
          "x": 14.53,
          "y": 9625
        },
        {
          "x": 14.84,
          "y": 9658
        },
        {
          "x": 15.14,
          "y": 9690
        },
        {
          "x": 15.6,
          "y": 9733
        },
        {
          "x": 15.91,
          "y": 9761
        },
        {
          "x": 16.37,
          "y": 9798
        },
        {
          "x": 16.68,
          "y": 9821
        }
      ],
      "efficiency": 1005.7,
      "bestEfficiency": 1633.6,
      "peak": 9821,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen3",
      "points": [
        {
          "x": 1.93,
          "y": 2583
        },
        {
          "x": 2.04,
          "y": 2677
        },
        {
          "x": 2.2,
          "y": 2818
        },
        {
          "x": 2.31,
          "y": 2911
        },
        {
          "x": 2.47,
          "y": 3050
        },
        {
          "x": 2.58,
          "y": 3141
        },
        {
          "x": 2.69,
          "y": 3231
        },
        {
          "x": 2.85,
          "y": 3364
        },
        {
          "x": 2.96,
          "y": 3451
        },
        {
          "x": 3.12,
          "y": 3578
        },
        {
          "x": 3.23,
          "y": 3661
        },
        {
          "x": 3.39,
          "y": 3782
        },
        {
          "x": 3.5,
          "y": 3861
        },
        {
          "x": 3.61,
          "y": 3937
        },
        {
          "x": 3.77,
          "y": 4048
        },
        {
          "x": 3.88,
          "y": 4119
        },
        {
          "x": 4.04,
          "y": 4222
        },
        {
          "x": 4.15,
          "y": 4287
        },
        {
          "x": 4.26,
          "y": 4351
        },
        {
          "x": 4.42,
          "y": 4442
        },
        {
          "x": 4.53,
          "y": 4501
        },
        {
          "x": 4.69,
          "y": 4584
        },
        {
          "x": 4.8,
          "y": 4637
        },
        {
          "x": 4.96,
          "y": 4713
        },
        {
          "x": 5.07,
          "y": 4760
        },
        {
          "x": 5.18,
          "y": 4806
        },
        {
          "x": 5.34,
          "y": 4871
        },
        {
          "x": 5.45,
          "y": 4912
        },
        {
          "x": 5.61,
          "y": 4971
        },
        {
          "x": 5.72,
          "y": 5007
        },
        {
          "x": 5.83,
          "y": 5042
        },
        {
          "x": 5.99,
          "y": 5092
        },
        {
          "x": 6.1,
          "y": 5122
        },
        {
          "x": 6.26,
          "y": 5166
        },
        {
          "x": 6.37,
          "y": 5194
        },
        {
          "x": 6.53,
          "y": 5232
        },
        {
          "x": 6.64,
          "y": 5256
        },
        {
          "x": 6.75,
          "y": 5279
        },
        {
          "x": 6.91,
          "y": 5311
        },
        {
          "x": 7.02,
          "y": 5331
        },
        {
          "x": 7.18,
          "y": 5359
        },
        {
          "x": 7.29,
          "y": 5377
        }
      ],
      "efficiency": 998.4,
      "bestEfficiency": 1338.3,
      "peak": 5377,
      "sweetSpotPower": 1.9
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "points": [
        {
          "x": 1.64,
          "y": 2409
        },
        {
          "x": 1.95,
          "y": 2889
        },
        {
          "x": 2.41,
          "y": 3557
        },
        {
          "x": 2.72,
          "y": 3969
        },
        {
          "x": 3.19,
          "y": 4544
        },
        {
          "x": 3.5,
          "y": 4899
        },
        {
          "x": 3.81,
          "y": 5234
        },
        {
          "x": 4.27,
          "y": 5699
        },
        {
          "x": 4.58,
          "y": 5987
        },
        {
          "x": 5.05,
          "y": 6388
        },
        {
          "x": 5.36,
          "y": 6635
        },
        {
          "x": 5.82,
          "y": 6980
        },
        {
          "x": 6.13,
          "y": 7193
        },
        {
          "x": 6.44,
          "y": 7393
        },
        {
          "x": 6.91,
          "y": 7672
        },
        {
          "x": 7.22,
          "y": 7845
        },
        {
          "x": 7.68,
          "y": 8085
        },
        {
          "x": 7.99,
          "y": 8234
        },
        {
          "x": 8.3,
          "y": 8374
        },
        {
          "x": 8.77,
          "y": 8568
        },
        {
          "x": 9.08,
          "y": 8688
        },
        {
          "x": 9.54,
          "y": 8856
        },
        {
          "x": 9.85,
          "y": 8959
        },
        {
          "x": 10.32,
          "y": 9103
        },
        {
          "x": 10.63,
          "y": 9192
        },
        {
          "x": 10.94,
          "y": 9276
        },
        {
          "x": 11.4,
          "y": 9393
        },
        {
          "x": 11.71,
          "y": 9465
        },
        {
          "x": 12.18,
          "y": 9565
        },
        {
          "x": 12.49,
          "y": 9627
        },
        {
          "x": 12.8,
          "y": 9686
        },
        {
          "x": 13.26,
          "y": 9767
        },
        {
          "x": 13.57,
          "y": 9817
        },
        {
          "x": 14.04,
          "y": 9887
        },
        {
          "x": 14.35,
          "y": 9931
        },
        {
          "x": 14.81,
          "y": 9991
        },
        {
          "x": 15.12,
          "y": 10028
        },
        {
          "x": 15.43,
          "y": 10063
        },
        {
          "x": 15.9,
          "y": 10112
        },
        {
          "x": 16.21,
          "y": 10142
        },
        {
          "x": 16.67,
          "y": 10184
        },
        {
          "x": 16.98,
          "y": 10210
        }
      ],
      "efficiency": 992.1,
      "bestEfficiency": 1481.5,
      "peak": 10210,
      "sweetSpotPower": 2
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "points": [
        {
          "x": 1.48,
          "y": 2781
        },
        {
          "x": 1.81,
          "y": 3167
        },
        {
          "x": 2.31,
          "y": 3714
        },
        {
          "x": 2.65,
          "y": 4059
        },
        {
          "x": 3.15,
          "y": 4548
        },
        {
          "x": 3.48,
          "y": 4856
        },
        {
          "x": 3.82,
          "y": 5151
        },
        {
          "x": 4.32,
          "y": 5569
        },
        {
          "x": 4.65,
          "y": 5833
        },
        {
          "x": 5.15,
          "y": 6207
        },
        {
          "x": 5.48,
          "y": 6442
        },
        {
          "x": 5.99,
          "y": 6777
        },
        {
          "x": 6.32,
          "y": 6987
        },
        {
          "x": 6.65,
          "y": 7189
        },
        {
          "x": 7.15,
          "y": 7475
        },
        {
          "x": 7.49,
          "y": 7655
        },
        {
          "x": 7.99,
          "y": 7910
        },
        {
          "x": 8.32,
          "y": 8071
        },
        {
          "x": 8.66,
          "y": 8225
        },
        {
          "x": 9.16,
          "y": 8444
        },
        {
          "x": 9.49,
          "y": 8582
        },
        {
          "x": 9.99,
          "y": 8777
        },
        {
          "x": 10.32,
          "y": 8900
        },
        {
          "x": 10.82,
          "y": 9075
        },
        {
          "x": 11.16,
          "y": 9185
        },
        {
          "x": 11.49,
          "y": 9290
        },
        {
          "x": 11.99,
          "y": 9439
        },
        {
          "x": 12.33,
          "y": 9533
        },
        {
          "x": 12.83,
          "y": 9667
        },
        {
          "x": 13.16,
          "y": 9751
        },
        {
          "x": 13.49,
          "y": 9831
        },
        {
          "x": 14,
          "y": 9945
        },
        {
          "x": 14.33,
          "y": 10017
        },
        {
          "x": 14.83,
          "y": 10119
        },
        {
          "x": 15.16,
          "y": 10184
        },
        {
          "x": 15.66,
          "y": 10275
        },
        {
          "x": 16,
          "y": 10332
        },
        {
          "x": 16.33,
          "y": 10387
        },
        {
          "x": 16.83,
          "y": 10465
        },
        {
          "x": 17.17,
          "y": 10514
        },
        {
          "x": 17.67,
          "y": 10584
        },
        {
          "x": 18,
          "y": 10628
        }
      ],
      "efficiency": 979.1,
      "bestEfficiency": 1879.1,
      "peak": 10628,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "points": [
        {
          "x": 1.01,
          "y": 1773
        },
        {
          "x": 1.36,
          "y": 2330
        },
        {
          "x": 1.89,
          "y": 3090
        },
        {
          "x": 2.24,
          "y": 3551
        },
        {
          "x": 2.77,
          "y": 4180
        },
        {
          "x": 3.12,
          "y": 4562
        },
        {
          "x": 3.47,
          "y": 4916
        },
        {
          "x": 4,
          "y": 5399
        },
        {
          "x": 4.35,
          "y": 5692
        },
        {
          "x": 4.88,
          "y": 6092
        },
        {
          "x": 5.23,
          "y": 6335
        },
        {
          "x": 5.76,
          "y": 6666
        },
        {
          "x": 6.11,
          "y": 6867
        },
        {
          "x": 6.46,
          "y": 7053
        },
        {
          "x": 6.99,
          "y": 7308
        },
        {
          "x": 7.34,
          "y": 7462
        },
        {
          "x": 7.87,
          "y": 7672
        },
        {
          "x": 8.22,
          "y": 7800
        },
        {
          "x": 8.58,
          "y": 7919
        },
        {
          "x": 9.1,
          "y": 8080
        },
        {
          "x": 9.46,
          "y": 8178
        },
        {
          "x": 9.98,
          "y": 8312
        },
        {
          "x": 10.34,
          "y": 8393
        },
        {
          "x": 10.86,
          "y": 8504
        },
        {
          "x": 11.22,
          "y": 8571
        },
        {
          "x": 11.57,
          "y": 8633
        },
        {
          "x": 12.1,
          "y": 8718
        },
        {
          "x": 12.45,
          "y": 8770
        },
        {
          "x": 12.98,
          "y": 8840
        },
        {
          "x": 13.33,
          "y": 8883
        },
        {
          "x": 13.68,
          "y": 8923
        },
        {
          "x": 14.21,
          "y": 8977
        },
        {
          "x": 14.56,
          "y": 9009
        },
        {
          "x": 15.09,
          "y": 9054
        },
        {
          "x": 15.44,
          "y": 9081
        },
        {
          "x": 15.97,
          "y": 9118
        },
        {
          "x": 16.32,
          "y": 9141
        },
        {
          "x": 16.67,
          "y": 9162
        },
        {
          "x": 17.2,
          "y": 9190
        },
        {
          "x": 17.55,
          "y": 9207
        },
        {
          "x": 18.08,
          "y": 9231
        },
        {
          "x": 18.43,
          "y": 9245
        }
      ],
      "efficiency": 947.2,
      "bestEfficiency": 1755.4,
      "peak": 9245,
      "sweetSpotPower": 1
    },
    {
      "brand": "联发科",
      "model": "天玑 9300+",
      "points": [
        {
          "x": 2.04,
          "y": 2393
        },
        {
          "x": 2.25,
          "y": 2711
        },
        {
          "x": 2.57,
          "y": 3157
        },
        {
          "x": 2.78,
          "y": 3435
        },
        {
          "x": 3.1,
          "y": 3823
        },
        {
          "x": 3.31,
          "y": 4065
        },
        {
          "x": 3.53,
          "y": 4293
        },
        {
          "x": 3.84,
          "y": 4614
        },
        {
          "x": 4.06,
          "y": 4813
        },
        {
          "x": 4.38,
          "y": 5092
        },
        {
          "x": 4.59,
          "y": 5266
        },
        {
          "x": 4.91,
          "y": 5509
        },
        {
          "x": 5.12,
          "y": 5660
        },
        {
          "x": 5.33,
          "y": 5803
        },
        {
          "x": 5.65,
          "y": 6004
        },
        {
          "x": 5.86,
          "y": 6128
        },
        {
          "x": 6.18,
          "y": 6303
        },
        {
          "x": 6.39,
          "y": 6412
        },
        {
          "x": 6.6,
          "y": 6514
        },
        {
          "x": 6.92,
          "y": 6658
        },
        {
          "x": 7.14,
          "y": 6748
        },
        {
          "x": 7.45,
          "y": 6873
        },
        {
          "x": 7.67,
          "y": 6951
        },
        {
          "x": 7.99,
          "y": 7060
        },
        {
          "x": 8.2,
          "y": 7128
        },
        {
          "x": 8.41,
          "y": 7193
        },
        {
          "x": 8.73,
          "y": 7283
        },
        {
          "x": 8.94,
          "y": 7339
        },
        {
          "x": 9.26,
          "y": 7417
        },
        {
          "x": 9.47,
          "y": 7466
        },
        {
          "x": 9.68,
          "y": 7512
        },
        {
          "x": 10,
          "y": 7577
        },
        {
          "x": 10.21,
          "y": 7617
        },
        {
          "x": 10.53,
          "y": 7673
        },
        {
          "x": 10.75,
          "y": 7708
        },
        {
          "x": 11.06,
          "y": 7757
        },
        {
          "x": 11.28,
          "y": 7788
        },
        {
          "x": 11.49,
          "y": 7816
        },
        {
          "x": 11.81,
          "y": 7857
        },
        {
          "x": 12.02,
          "y": 7882
        },
        {
          "x": 12.34,
          "y": 7917
        },
        {
          "x": 12.55,
          "y": 7939
        }
      ],
      "efficiency": 943.6,
      "bestEfficiency": 1235.6,
      "peak": 7939,
      "sweetSpotPower": 2.8
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "points": [
        {
          "x": 1.62,
          "y": 2030
        },
        {
          "x": 1.72,
          "y": 2119
        },
        {
          "x": 1.88,
          "y": 2250
        },
        {
          "x": 1.98,
          "y": 2336
        },
        {
          "x": 2.13,
          "y": 2462
        },
        {
          "x": 2.23,
          "y": 2544
        },
        {
          "x": 2.34,
          "y": 2625
        },
        {
          "x": 2.49,
          "y": 2743
        },
        {
          "x": 2.59,
          "y": 2820
        },
        {
          "x": 2.75,
          "y": 2933
        },
        {
          "x": 2.85,
          "y": 3006
        },
        {
          "x": 3,
          "y": 3113
        },
        {
          "x": 3.11,
          "y": 3182
        },
        {
          "x": 3.21,
          "y": 3250
        },
        {
          "x": 3.36,
          "y": 3348
        },
        {
          "x": 3.46,
          "y": 3412
        },
        {
          "x": 3.62,
          "y": 3505
        },
        {
          "x": 3.72,
          "y": 3565
        },
        {
          "x": 3.82,
          "y": 3624
        },
        {
          "x": 3.98,
          "y": 3709
        },
        {
          "x": 4.08,
          "y": 3764
        },
        {
          "x": 4.23,
          "y": 3844
        },
        {
          "x": 4.33,
          "y": 3895
        },
        {
          "x": 4.49,
          "y": 3969
        },
        {
          "x": 4.59,
          "y": 4017
        },
        {
          "x": 4.69,
          "y": 4064
        },
        {
          "x": 4.85,
          "y": 4131
        },
        {
          "x": 4.95,
          "y": 4174
        },
        {
          "x": 5.1,
          "y": 4237
        },
        {
          "x": 5.2,
          "y": 4277
        },
        {
          "x": 5.31,
          "y": 4316
        },
        {
          "x": 5.46,
          "y": 4372
        },
        {
          "x": 5.56,
          "y": 4408
        },
        {
          "x": 5.72,
          "y": 4460
        },
        {
          "x": 5.82,
          "y": 4493
        },
        {
          "x": 5.97,
          "y": 4541
        },
        {
          "x": 6.08,
          "y": 4572
        },
        {
          "x": 6.18,
          "y": 4602
        },
        {
          "x": 6.33,
          "y": 4645
        },
        {
          "x": 6.43,
          "y": 4672
        },
        {
          "x": 6.59,
          "y": 4711
        },
        {
          "x": 6.69,
          "y": 4737
        }
      ],
      "efficiency": 934.7,
      "bestEfficiency": 1253.1,
      "peak": 4737,
      "sweetSpotPower": 1.6
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "points": [
        {
          "x": 1.82,
          "y": 2293
        },
        {
          "x": 1.95,
          "y": 2433
        },
        {
          "x": 2.15,
          "y": 2633
        },
        {
          "x": 2.29,
          "y": 2760
        },
        {
          "x": 2.49,
          "y": 2943
        },
        {
          "x": 2.62,
          "y": 3059
        },
        {
          "x": 2.76,
          "y": 3171
        },
        {
          "x": 2.96,
          "y": 3332
        },
        {
          "x": 3.09,
          "y": 3434
        },
        {
          "x": 3.29,
          "y": 3581
        },
        {
          "x": 3.43,
          "y": 3674
        },
        {
          "x": 3.63,
          "y": 3808
        },
        {
          "x": 3.76,
          "y": 3894
        },
        {
          "x": 3.9,
          "y": 3976
        },
        {
          "x": 4.1,
          "y": 4094
        },
        {
          "x": 4.23,
          "y": 4169
        },
        {
          "x": 4.43,
          "y": 4277
        },
        {
          "x": 4.57,
          "y": 4345
        },
        {
          "x": 4.7,
          "y": 4411
        },
        {
          "x": 4.9,
          "y": 4506
        },
        {
          "x": 5.03,
          "y": 4566
        },
        {
          "x": 5.24,
          "y": 4653
        },
        {
          "x": 5.37,
          "y": 4708
        },
        {
          "x": 5.57,
          "y": 4787
        },
        {
          "x": 5.7,
          "y": 4837
        },
        {
          "x": 5.84,
          "y": 4886
        },
        {
          "x": 6.04,
          "y": 4955
        },
        {
          "x": 6.17,
          "y": 4999
        },
        {
          "x": 6.37,
          "y": 5063
        },
        {
          "x": 6.51,
          "y": 5103
        },
        {
          "x": 6.64,
          "y": 5142
        },
        {
          "x": 6.84,
          "y": 5198
        },
        {
          "x": 6.98,
          "y": 5234
        },
        {
          "x": 7.18,
          "y": 5284
        },
        {
          "x": 7.31,
          "y": 5317
        },
        {
          "x": 7.51,
          "y": 5363
        },
        {
          "x": 7.65,
          "y": 5393
        },
        {
          "x": 7.78,
          "y": 5422
        },
        {
          "x": 7.98,
          "y": 5462
        },
        {
          "x": 8.12,
          "y": 5489
        },
        {
          "x": 8.32,
          "y": 5526
        },
        {
          "x": 8.45,
          "y": 5550
        }
      ],
      "efficiency": 920.6,
      "bestEfficiency": 1259.9,
      "peak": 5550,
      "sweetSpotPower": 1.8
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "points": [
        {
          "x": 1.78,
          "y": 2402
        },
        {
          "x": 1.92,
          "y": 2514
        },
        {
          "x": 2.14,
          "y": 2682
        },
        {
          "x": 2.29,
          "y": 2794
        },
        {
          "x": 2.5,
          "y": 2959
        },
        {
          "x": 2.65,
          "y": 3067
        },
        {
          "x": 2.79,
          "y": 3174
        },
        {
          "x": 3.01,
          "y": 3330
        },
        {
          "x": 3.16,
          "y": 3432
        },
        {
          "x": 3.37,
          "y": 3580
        },
        {
          "x": 3.52,
          "y": 3676
        },
        {
          "x": 3.74,
          "y": 3815
        },
        {
          "x": 3.88,
          "y": 3903
        },
        {
          "x": 4.03,
          "y": 3989
        },
        {
          "x": 4.24,
          "y": 4112
        },
        {
          "x": 4.39,
          "y": 4190
        },
        {
          "x": 4.6,
          "y": 4302
        },
        {
          "x": 4.75,
          "y": 4372
        },
        {
          "x": 4.89,
          "y": 4440
        },
        {
          "x": 5.11,
          "y": 4535
        },
        {
          "x": 5.26,
          "y": 4595
        },
        {
          "x": 5.47,
          "y": 4680
        },
        {
          "x": 5.62,
          "y": 4733
        },
        {
          "x": 5.84,
          "y": 4807
        },
        {
          "x": 5.98,
          "y": 4854
        },
        {
          "x": 6.13,
          "y": 4898
        },
        {
          "x": 6.34,
          "y": 4959
        },
        {
          "x": 6.49,
          "y": 4997
        },
        {
          "x": 6.7,
          "y": 5050
        },
        {
          "x": 6.85,
          "y": 5083
        },
        {
          "x": 6.99,
          "y": 5114
        },
        {
          "x": 7.21,
          "y": 5157
        },
        {
          "x": 7.36,
          "y": 5183
        },
        {
          "x": 7.57,
          "y": 5220
        },
        {
          "x": 7.72,
          "y": 5243
        },
        {
          "x": 7.94,
          "y": 5274
        },
        {
          "x": 8.08,
          "y": 5294
        },
        {
          "x": 8.23,
          "y": 5312
        },
        {
          "x": 8.44,
          "y": 5337
        },
        {
          "x": 8.59,
          "y": 5352
        },
        {
          "x": 8.81,
          "y": 5373
        },
        {
          "x": 8.95,
          "y": 5386
        }
      ],
      "efficiency": 893,
      "bestEfficiency": 1349.4,
      "peak": 5386,
      "sweetSpotPower": 1.8
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "points": [
        {
          "x": 1.29,
          "y": 1655
        },
        {
          "x": 1.44,
          "y": 1801
        },
        {
          "x": 1.66,
          "y": 2009
        },
        {
          "x": 1.81,
          "y": 2142
        },
        {
          "x": 2.03,
          "y": 2333
        },
        {
          "x": 2.18,
          "y": 2454
        },
        {
          "x": 2.33,
          "y": 2572
        },
        {
          "x": 2.55,
          "y": 2739
        },
        {
          "x": 2.7,
          "y": 2846
        },
        {
          "x": 2.92,
          "y": 3000
        },
        {
          "x": 3.07,
          "y": 3098
        },
        {
          "x": 3.29,
          "y": 3238
        },
        {
          "x": 3.44,
          "y": 3327
        },
        {
          "x": 3.59,
          "y": 3413
        },
        {
          "x": 3.81,
          "y": 3536
        },
        {
          "x": 3.96,
          "y": 3615
        },
        {
          "x": 4.19,
          "y": 3727
        },
        {
          "x": 4.33,
          "y": 3799
        },
        {
          "x": 4.48,
          "y": 3868
        },
        {
          "x": 4.71,
          "y": 3968
        },
        {
          "x": 4.85,
          "y": 4031
        },
        {
          "x": 5.08,
          "y": 4121
        },
        {
          "x": 5.22,
          "y": 4179
        },
        {
          "x": 5.45,
          "y": 4262
        },
        {
          "x": 5.6,
          "y": 4315
        },
        {
          "x": 5.74,
          "y": 4365
        },
        {
          "x": 5.97,
          "y": 4438
        },
        {
          "x": 6.12,
          "y": 4485
        },
        {
          "x": 6.34,
          "y": 4551
        },
        {
          "x": 6.49,
          "y": 4594
        },
        {
          "x": 6.64,
          "y": 4635
        },
        {
          "x": 6.86,
          "y": 4693
        },
        {
          "x": 7.01,
          "y": 4730
        },
        {
          "x": 7.23,
          "y": 4784
        },
        {
          "x": 7.38,
          "y": 4818
        },
        {
          "x": 7.6,
          "y": 4867
        },
        {
          "x": 7.75,
          "y": 4898
        },
        {
          "x": 7.9,
          "y": 4928
        },
        {
          "x": 8.12,
          "y": 4971
        },
        {
          "x": 8.27,
          "y": 4999
        },
        {
          "x": 8.49,
          "y": 5038
        },
        {
          "x": 8.64,
          "y": 5063
        }
      ],
      "efficiency": 857.3,
      "bestEfficiency": 1282.9,
      "peak": 5063,
      "sweetSpotPower": 1.3
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "points": [
        {
          "x": 2.47,
          "y": 2190
        },
        {
          "x": 2.68,
          "y": 2436
        },
        {
          "x": 2.99,
          "y": 2801
        },
        {
          "x": 3.19,
          "y": 3039
        },
        {
          "x": 3.51,
          "y": 3388
        },
        {
          "x": 3.71,
          "y": 3614
        },
        {
          "x": 3.92,
          "y": 3832
        },
        {
          "x": 4.23,
          "y": 4147
        },
        {
          "x": 4.44,
          "y": 4347
        },
        {
          "x": 4.75,
          "y": 4631
        },
        {
          "x": 4.95,
          "y": 4810
        },
        {
          "x": 5.27,
          "y": 5062
        },
        {
          "x": 5.47,
          "y": 5219
        },
        {
          "x": 5.68,
          "y": 5367
        },
        {
          "x": 5.99,
          "y": 5574
        },
        {
          "x": 6.2,
          "y": 5701
        },
        {
          "x": 6.51,
          "y": 5877
        },
        {
          "x": 6.71,
          "y": 5985
        },
        {
          "x": 6.92,
          "y": 6086
        },
        {
          "x": 7.23,
          "y": 6224
        },
        {
          "x": 7.44,
          "y": 6307
        },
        {
          "x": 7.75,
          "y": 6422
        },
        {
          "x": 7.96,
          "y": 6491
        },
        {
          "x": 8.27,
          "y": 6585
        },
        {
          "x": 8.48,
          "y": 6642
        },
        {
          "x": 8.68,
          "y": 6695
        },
        {
          "x": 8.99,
          "y": 6766
        },
        {
          "x": 9.2,
          "y": 6808
        },
        {
          "x": 9.51,
          "y": 6866
        },
        {
          "x": 9.72,
          "y": 6900
        },
        {
          "x": 9.92,
          "y": 6932
        },
        {
          "x": 10.24,
          "y": 6975
        },
        {
          "x": 10.44,
          "y": 7001
        },
        {
          "x": 10.75,
          "y": 7035
        },
        {
          "x": 10.96,
          "y": 7056
        },
        {
          "x": 11.27,
          "y": 7083
        },
        {
          "x": 11.48,
          "y": 7100
        },
        {
          "x": 11.68,
          "y": 7115
        },
        {
          "x": 12,
          "y": 7135
        },
        {
          "x": 12.2,
          "y": 7147
        },
        {
          "x": 12.51,
          "y": 7163
        },
        {
          "x": 12.72,
          "y": 7173
        }
      ],
      "efficiency": 810.5,
      "bestEfficiency": 980.4,
      "peak": 7173,
      "sweetSpotPower": 4.2
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "points": [
        {
          "x": 2.38,
          "y": 2877
        },
        {
          "x": 2.52,
          "y": 2961
        },
        {
          "x": 2.73,
          "y": 3084
        },
        {
          "x": 2.87,
          "y": 3164
        },
        {
          "x": 3.07,
          "y": 3280
        },
        {
          "x": 3.21,
          "y": 3355
        },
        {
          "x": 3.35,
          "y": 3429
        },
        {
          "x": 3.56,
          "y": 3536
        },
        {
          "x": 3.7,
          "y": 3605
        },
        {
          "x": 3.91,
          "y": 3706
        },
        {
          "x": 4.05,
          "y": 3772
        },
        {
          "x": 4.26,
          "y": 3867
        },
        {
          "x": 4.4,
          "y": 3929
        },
        {
          "x": 4.53,
          "y": 3989
        },
        {
          "x": 4.74,
          "y": 4077
        },
        {
          "x": 4.88,
          "y": 4135
        },
        {
          "x": 5.09,
          "y": 4218
        },
        {
          "x": 5.23,
          "y": 4272
        },
        {
          "x": 5.37,
          "y": 4324
        },
        {
          "x": 5.58,
          "y": 4401
        },
        {
          "x": 5.72,
          "y": 4451
        },
        {
          "x": 5.92,
          "y": 4523
        },
        {
          "x": 6.06,
          "y": 4570
        },
        {
          "x": 6.27,
          "y": 4638
        },
        {
          "x": 6.41,
          "y": 4683
        },
        {
          "x": 6.55,
          "y": 4726
        },
        {
          "x": 6.76,
          "y": 4789
        },
        {
          "x": 6.9,
          "y": 4830
        },
        {
          "x": 7.11,
          "y": 4890
        },
        {
          "x": 7.24,
          "y": 4928
        },
        {
          "x": 7.38,
          "y": 4966
        },
        {
          "x": 7.59,
          "y": 5021
        },
        {
          "x": 7.73,
          "y": 5056
        },
        {
          "x": 7.94,
          "y": 5108
        },
        {
          "x": 8.08,
          "y": 5142
        },
        {
          "x": 8.29,
          "y": 5191
        },
        {
          "x": 8.43,
          "y": 5223
        },
        {
          "x": 8.57,
          "y": 5254
        },
        {
          "x": 8.77,
          "y": 5299
        },
        {
          "x": 8.91,
          "y": 5328
        },
        {
          "x": 9.12,
          "y": 5371
        },
        {
          "x": 9.26,
          "y": 5399
        }
      ],
      "efficiency": 809.4,
      "bestEfficiency": 1208.8,
      "peak": 5399,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "points": [
        {
          "x": 1.7,
          "y": 2096
        },
        {
          "x": 1.84,
          "y": 2204
        },
        {
          "x": 2.05,
          "y": 2357
        },
        {
          "x": 2.19,
          "y": 2455
        },
        {
          "x": 2.41,
          "y": 2594
        },
        {
          "x": 2.55,
          "y": 2682
        },
        {
          "x": 2.69,
          "y": 2767
        },
        {
          "x": 2.9,
          "y": 2887
        },
        {
          "x": 3.04,
          "y": 2964
        },
        {
          "x": 3.26,
          "y": 3073
        },
        {
          "x": 3.4,
          "y": 3142
        },
        {
          "x": 3.61,
          "y": 3241
        },
        {
          "x": 3.75,
          "y": 3304
        },
        {
          "x": 3.89,
          "y": 3364
        },
        {
          "x": 4.1,
          "y": 3449
        },
        {
          "x": 4.25,
          "y": 3504
        },
        {
          "x": 4.46,
          "y": 3581
        },
        {
          "x": 4.6,
          "y": 3630
        },
        {
          "x": 4.74,
          "y": 3678
        },
        {
          "x": 4.95,
          "y": 3745
        },
        {
          "x": 5.09,
          "y": 3787
        },
        {
          "x": 5.31,
          "y": 3848
        },
        {
          "x": 5.45,
          "y": 3887
        },
        {
          "x": 5.66,
          "y": 3942
        },
        {
          "x": 5.8,
          "y": 3977
        },
        {
          "x": 5.94,
          "y": 4010
        },
        {
          "x": 6.15,
          "y": 4058
        },
        {
          "x": 6.3,
          "y": 4088
        },
        {
          "x": 6.51,
          "y": 4132
        },
        {
          "x": 6.65,
          "y": 4159
        },
        {
          "x": 6.79,
          "y": 4185
        },
        {
          "x": 7,
          "y": 4223
        },
        {
          "x": 7.14,
          "y": 4247
        },
        {
          "x": 7.36,
          "y": 4280
        },
        {
          "x": 7.5,
          "y": 4302
        },
        {
          "x": 7.71,
          "y": 4333
        },
        {
          "x": 7.85,
          "y": 4352
        },
        {
          "x": 7.99,
          "y": 4371
        },
        {
          "x": 8.21,
          "y": 4397
        },
        {
          "x": 8.35,
          "y": 4414
        },
        {
          "x": 8.56,
          "y": 4438
        },
        {
          "x": 8.7,
          "y": 4454
        }
      ],
      "efficiency": 777.7,
      "bestEfficiency": 1232.9,
      "peak": 4454,
      "sweetSpotPower": 1.7
    },
    {
      "brand": "华为",
      "model": "麒麟 8000",
      "points": [
        {
          "x": 2.15,
          "y": 2204
        },
        {
          "x": 5.71,
          "y": 2882
        }
      ],
      "efficiency": 764.9,
      "bestEfficiency": 1025.1,
      "peak": 2882,
      "sweetSpotPower": 2.2
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "points": [
        {
          "x": 2.28,
          "y": 1939
        },
        {
          "x": 2.43,
          "y": 2092
        },
        {
          "x": 2.65,
          "y": 2320
        },
        {
          "x": 2.8,
          "y": 2470
        },
        {
          "x": 3.02,
          "y": 2687
        },
        {
          "x": 3.17,
          "y": 2825
        },
        {
          "x": 3.32,
          "y": 2959
        },
        {
          "x": 3.54,
          "y": 3148
        },
        {
          "x": 3.69,
          "y": 3266
        },
        {
          "x": 3.91,
          "y": 3430
        },
        {
          "x": 4.06,
          "y": 3530
        },
        {
          "x": 4.28,
          "y": 3668
        },
        {
          "x": 4.43,
          "y": 3752
        },
        {
          "x": 4.58,
          "y": 3829
        },
        {
          "x": 4.8,
          "y": 3933
        },
        {
          "x": 4.95,
          "y": 3995
        },
        {
          "x": 5.17,
          "y": 4078
        },
        {
          "x": 5.32,
          "y": 4127
        },
        {
          "x": 5.47,
          "y": 4172
        },
        {
          "x": 5.69,
          "y": 4231
        },
        {
          "x": 5.84,
          "y": 4266
        },
        {
          "x": 6.06,
          "y": 4311
        },
        {
          "x": 6.21,
          "y": 4338
        },
        {
          "x": 6.43,
          "y": 4373
        },
        {
          "x": 6.58,
          "y": 4393
        },
        {
          "x": 6.73,
          "y": 4411
        },
        {
          "x": 6.95,
          "y": 4435
        },
        {
          "x": 7.1,
          "y": 4449
        },
        {
          "x": 7.32,
          "y": 4467
        },
        {
          "x": 7.47,
          "y": 4477
        },
        {
          "x": 7.62,
          "y": 4486
        },
        {
          "x": 7.84,
          "y": 4498
        },
        {
          "x": 7.99,
          "y": 4505
        },
        {
          "x": 8.21,
          "y": 4514
        },
        {
          "x": 8.36,
          "y": 4520
        },
        {
          "x": 8.58,
          "y": 4526
        },
        {
          "x": 8.73,
          "y": 4530
        },
        {
          "x": 8.88,
          "y": 4534
        },
        {
          "x": 9.1,
          "y": 4538
        },
        {
          "x": 9.25,
          "y": 4541
        },
        {
          "x": 9.47,
          "y": 4544
        },
        {
          "x": 9.62,
          "y": 4546
        }
      ],
      "efficiency": 710.3,
      "bestEfficiency": 891.3,
      "peak": 4546,
      "sweetSpotPower": 3.3
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "points": [
        {
          "x": 4.29,
          "y": 3679
        },
        {
          "x": 11.47,
          "y": 5314
        }
      ],
      "efficiency": 660.4,
      "bestEfficiency": 857.6,
      "peak": 5314,
      "sweetSpotPower": 4.3
    },
    {
      "brand": "华为",
      "model": "麒麟 9010",
      "points": [
        {
          "x": 4.18,
          "y": 3421
        },
        {
          "x": 10.42,
          "y": 4769
        }
      ],
      "efficiency": 638,
      "bestEfficiency": 818.4,
      "peak": 4769,
      "sweetSpotPower": 4.2
    },
    {
      "brand": "华为",
      "model": "麒麟 9000S",
      "points": [
        {
          "x": 2.56,
          "y": 2347
        },
        {
          "x": 2.71,
          "y": 2425
        },
        {
          "x": 2.93,
          "y": 2539
        },
        {
          "x": 3.08,
          "y": 2612
        },
        {
          "x": 3.3,
          "y": 2719
        },
        {
          "x": 3.45,
          "y": 2787
        },
        {
          "x": 3.6,
          "y": 2854
        },
        {
          "x": 3.82,
          "y": 2951
        },
        {
          "x": 3.97,
          "y": 3013
        },
        {
          "x": 4.19,
          "y": 3103
        },
        {
          "x": 4.34,
          "y": 3161
        },
        {
          "x": 4.56,
          "y": 3244
        },
        {
          "x": 4.71,
          "y": 3297
        },
        {
          "x": 4.86,
          "y": 3348
        },
        {
          "x": 5.08,
          "y": 3422
        },
        {
          "x": 5.23,
          "y": 3469
        },
        {
          "x": 5.45,
          "y": 3536
        },
        {
          "x": 5.6,
          "y": 3579
        },
        {
          "x": 5.74,
          "y": 3621
        },
        {
          "x": 5.97,
          "y": 3680
        },
        {
          "x": 6.11,
          "y": 3718
        },
        {
          "x": 6.34,
          "y": 3771
        },
        {
          "x": 6.48,
          "y": 3806
        },
        {
          "x": 6.71,
          "y": 3855
        },
        {
          "x": 6.85,
          "y": 3885
        },
        {
          "x": 7,
          "y": 3915
        },
        {
          "x": 7.22,
          "y": 3958
        },
        {
          "x": 7.37,
          "y": 3984
        },
        {
          "x": 7.59,
          "y": 4023
        },
        {
          "x": 7.74,
          "y": 4047
        },
        {
          "x": 7.89,
          "y": 4070
        },
        {
          "x": 8.11,
          "y": 4103
        },
        {
          "x": 8.26,
          "y": 4124
        },
        {
          "x": 8.48,
          "y": 4153
        },
        {
          "x": 8.63,
          "y": 4172
        },
        {
          "x": 8.85,
          "y": 4199
        },
        {
          "x": 9,
          "y": 4215
        },
        {
          "x": 9.15,
          "y": 4231
        },
        {
          "x": 9.37,
          "y": 4254
        },
        {
          "x": 9.52,
          "y": 4268
        },
        {
          "x": 9.74,
          "y": 4289
        },
        {
          "x": 9.89,
          "y": 4302
        }
      ],
      "efficiency": 624.6,
      "bestEfficiency": 916.8,
      "peak": 4302,
      "sweetSpotPower": 2.6
    },
    {
      "brand": "华为",
      "model": "麒麟 9000SL",
      "points": [
        {
          "x": 3.07,
          "y": 2280
        },
        {
          "x": 7.31,
          "y": 3155
        }
      ],
      "efficiency": 587.1,
      "bestEfficiency": 742.7,
      "peak": 3155,
      "sweetSpotPower": 3.1
    }
  ],
  "mobileGpuCurves": [
    {
      "brand": "联发科",
      "model": "天玑 9400",
      "points": [
        {
          "x": 1.71,
          "y": 847
        },
        {
          "x": 1.9,
          "y": 922
        },
        {
          "x": 2.18,
          "y": 1029
        },
        {
          "x": 2.37,
          "y": 1098
        },
        {
          "x": 2.65,
          "y": 1197
        },
        {
          "x": 2.84,
          "y": 1260
        },
        {
          "x": 3.03,
          "y": 1321
        },
        {
          "x": 3.32,
          "y": 1408
        },
        {
          "x": 3.5,
          "y": 1464
        },
        {
          "x": 3.79,
          "y": 1544
        },
        {
          "x": 3.98,
          "y": 1596
        },
        {
          "x": 4.26,
          "y": 1670
        },
        {
          "x": 4.45,
          "y": 1717
        },
        {
          "x": 4.64,
          "y": 1762
        },
        {
          "x": 4.92,
          "y": 1828
        },
        {
          "x": 5.11,
          "y": 1869
        },
        {
          "x": 5.39,
          "y": 1929
        },
        {
          "x": 5.58,
          "y": 1968
        },
        {
          "x": 5.77,
          "y": 2005
        },
        {
          "x": 6.05,
          "y": 2058
        },
        {
          "x": 6.24,
          "y": 2092
        },
        {
          "x": 6.53,
          "y": 2141
        },
        {
          "x": 6.72,
          "y": 2172
        },
        {
          "x": 7,
          "y": 2217
        },
        {
          "x": 7.19,
          "y": 2246
        },
        {
          "x": 7.38,
          "y": 2273
        },
        {
          "x": 7.66,
          "y": 2313
        },
        {
          "x": 7.85,
          "y": 2338
        },
        {
          "x": 8.13,
          "y": 2375
        },
        {
          "x": 8.32,
          "y": 2398
        },
        {
          "x": 8.51,
          "y": 2421
        },
        {
          "x": 8.79,
          "y": 2453
        },
        {
          "x": 8.98,
          "y": 2474
        },
        {
          "x": 9.27,
          "y": 2504
        },
        {
          "x": 9.45,
          "y": 2523
        },
        {
          "x": 9.74,
          "y": 2550
        },
        {
          "x": 9.93,
          "y": 2567
        },
        {
          "x": 10.12,
          "y": 2584
        },
        {
          "x": 10.4,
          "y": 2608
        },
        {
          "x": 10.59,
          "y": 2624
        },
        {
          "x": 10.87,
          "y": 2646
        },
        {
          "x": 11.06,
          "y": 2660
        }
      ],
      "efficiency": 343.5,
      "bestEfficiency": 495.3,
      "peak": 2660,
      "sweetSpotPower": 1.7
    },
    {
      "brand": "苹果",
      "model": "A19",
      "points": [
        {
          "x": 2.51,
          "y": 1231
        },
        {
          "x": 2.67,
          "y": 1276
        },
        {
          "x": 2.9,
          "y": 1342
        },
        {
          "x": 3.06,
          "y": 1386
        },
        {
          "x": 3.29,
          "y": 1448
        },
        {
          "x": 3.45,
          "y": 1489
        },
        {
          "x": 3.61,
          "y": 1529
        },
        {
          "x": 3.84,
          "y": 1587
        },
        {
          "x": 4,
          "y": 1624
        },
        {
          "x": 4.24,
          "y": 1679
        },
        {
          "x": 4.39,
          "y": 1714
        },
        {
          "x": 4.63,
          "y": 1766
        },
        {
          "x": 4.79,
          "y": 1799
        },
        {
          "x": 4.94,
          "y": 1832
        },
        {
          "x": 5.18,
          "y": 1880
        },
        {
          "x": 5.34,
          "y": 1911
        },
        {
          "x": 5.57,
          "y": 1956
        },
        {
          "x": 5.73,
          "y": 1985
        },
        {
          "x": 5.88,
          "y": 2014
        },
        {
          "x": 6.12,
          "y": 2055
        },
        {
          "x": 6.28,
          "y": 2082
        },
        {
          "x": 6.51,
          "y": 2122
        },
        {
          "x": 6.67,
          "y": 2147
        },
        {
          "x": 6.91,
          "y": 2184
        },
        {
          "x": 7.06,
          "y": 2208
        },
        {
          "x": 7.22,
          "y": 2232
        },
        {
          "x": 7.45,
          "y": 2266
        },
        {
          "x": 7.61,
          "y": 2288
        },
        {
          "x": 7.85,
          "y": 2321
        },
        {
          "x": 8,
          "y": 2342
        },
        {
          "x": 8.16,
          "y": 2362
        },
        {
          "x": 8.4,
          "y": 2392
        },
        {
          "x": 8.55,
          "y": 2411
        },
        {
          "x": 8.79,
          "y": 2440
        },
        {
          "x": 8.95,
          "y": 2458
        },
        {
          "x": 9.18,
          "y": 2485
        },
        {
          "x": 9.34,
          "y": 2502
        },
        {
          "x": 9.5,
          "y": 2519
        },
        {
          "x": 9.73,
          "y": 2543
        },
        {
          "x": 9.89,
          "y": 2559
        },
        {
          "x": 10.12,
          "y": 2583
        },
        {
          "x": 10.28,
          "y": 2598
        }
      ],
      "efficiency": 341.9,
      "bestEfficiency": 490.4,
      "peak": 2598,
      "sweetSpotPower": 2.5
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite Gen5",
      "points": [
        {
          "x": 1.17,
          "y": 434
        },
        {
          "x": 1.44,
          "y": 590
        },
        {
          "x": 1.84,
          "y": 807
        },
        {
          "x": 2.11,
          "y": 943
        },
        {
          "x": 2.51,
          "y": 1132
        },
        {
          "x": 2.78,
          "y": 1250
        },
        {
          "x": 3.05,
          "y": 1361
        },
        {
          "x": 3.45,
          "y": 1517
        },
        {
          "x": 3.72,
          "y": 1613
        },
        {
          "x": 4.12,
          "y": 1749
        },
        {
          "x": 4.39,
          "y": 1833
        },
        {
          "x": 4.79,
          "y": 1951
        },
        {
          "x": 5.06,
          "y": 2024
        },
        {
          "x": 5.33,
          "y": 2094
        },
        {
          "x": 5.73,
          "y": 2191
        },
        {
          "x": 6,
          "y": 2251
        },
        {
          "x": 6.4,
          "y": 2335
        },
        {
          "x": 6.67,
          "y": 2388
        },
        {
          "x": 6.93,
          "y": 2437
        },
        {
          "x": 7.34,
          "y": 2507
        },
        {
          "x": 7.6,
          "y": 2550
        },
        {
          "x": 8.01,
          "y": 2610
        },
        {
          "x": 8.27,
          "y": 2648
        },
        {
          "x": 8.68,
          "y": 2700
        },
        {
          "x": 8.94,
          "y": 2733
        },
        {
          "x": 9.21,
          "y": 2764
        },
        {
          "x": 9.61,
          "y": 2807
        },
        {
          "x": 9.88,
          "y": 2834
        },
        {
          "x": 10.28,
          "y": 2872
        },
        {
          "x": 10.55,
          "y": 2895
        },
        {
          "x": 10.82,
          "y": 2917
        },
        {
          "x": 11.22,
          "y": 2948
        },
        {
          "x": 11.49,
          "y": 2967
        },
        {
          "x": 11.89,
          "y": 2994
        },
        {
          "x": 12.16,
          "y": 3011
        },
        {
          "x": 12.56,
          "y": 3034
        },
        {
          "x": 12.83,
          "y": 3049
        },
        {
          "x": 13.1,
          "y": 3063
        },
        {
          "x": 13.5,
          "y": 3082
        },
        {
          "x": 13.77,
          "y": 3094
        },
        {
          "x": 14.17,
          "y": 3111
        },
        {
          "x": 14.44,
          "y": 3121
        }
      ],
      "efficiency": 333.9,
      "bestEfficiency": 451,
      "peak": 3121,
      "sweetSpotPower": 2.5
    },
    {
      "brand": "联发科",
      "model": "天玑 9500",
      "points": [
        {
          "x": 2.85,
          "y": 1459
        },
        {
          "x": 3.09,
          "y": 1533
        },
        {
          "x": 3.45,
          "y": 1640
        },
        {
          "x": 3.69,
          "y": 1708
        },
        {
          "x": 4.06,
          "y": 1808
        },
        {
          "x": 4.3,
          "y": 1871
        },
        {
          "x": 4.54,
          "y": 1933
        },
        {
          "x": 4.9,
          "y": 2022
        },
        {
          "x": 5.14,
          "y": 2080
        },
        {
          "x": 5.5,
          "y": 2162
        },
        {
          "x": 5.74,
          "y": 2215
        },
        {
          "x": 6.11,
          "y": 2292
        },
        {
          "x": 6.35,
          "y": 2341
        },
        {
          "x": 6.59,
          "y": 2389
        },
        {
          "x": 6.95,
          "y": 2458
        },
        {
          "x": 7.19,
          "y": 2502
        },
        {
          "x": 7.55,
          "y": 2566
        },
        {
          "x": 7.79,
          "y": 2607
        },
        {
          "x": 8.04,
          "y": 2647
        },
        {
          "x": 8.4,
          "y": 2705
        },
        {
          "x": 8.64,
          "y": 2742
        },
        {
          "x": 9,
          "y": 2795
        },
        {
          "x": 9.24,
          "y": 2829
        },
        {
          "x": 9.6,
          "y": 2879
        },
        {
          "x": 9.85,
          "y": 2910
        },
        {
          "x": 10.09,
          "y": 2941
        },
        {
          "x": 10.45,
          "y": 2986
        },
        {
          "x": 10.69,
          "y": 3014
        },
        {
          "x": 11.05,
          "y": 3055
        },
        {
          "x": 11.29,
          "y": 3082
        },
        {
          "x": 11.53,
          "y": 3107
        },
        {
          "x": 11.9,
          "y": 3144
        },
        {
          "x": 12.14,
          "y": 3168
        },
        {
          "x": 12.5,
          "y": 3203
        },
        {
          "x": 12.74,
          "y": 3225
        },
        {
          "x": 13.1,
          "y": 3256
        },
        {
          "x": 13.34,
          "y": 3277
        },
        {
          "x": 13.58,
          "y": 3297
        },
        {
          "x": 13.95,
          "y": 3325
        },
        {
          "x": 14.19,
          "y": 3344
        },
        {
          "x": 14.55,
          "y": 3370
        },
        {
          "x": 14.79,
          "y": 3387
        }
      ],
      "efficiency": 330.9,
      "bestEfficiency": 511.9,
      "peak": 3387,
      "sweetSpotPower": 2.9
    },
    {
      "brand": "苹果",
      "model": "A19 Pro",
      "points": [
        {
          "x": 2.76,
          "y": 1305
        },
        {
          "x": 2.97,
          "y": 1368
        },
        {
          "x": 3.29,
          "y": 1459
        },
        {
          "x": 3.5,
          "y": 1518
        },
        {
          "x": 3.81,
          "y": 1603
        },
        {
          "x": 4.02,
          "y": 1658
        },
        {
          "x": 4.23,
          "y": 1711
        },
        {
          "x": 4.55,
          "y": 1788
        },
        {
          "x": 4.76,
          "y": 1838
        },
        {
          "x": 5.08,
          "y": 1910
        },
        {
          "x": 5.29,
          "y": 1956
        },
        {
          "x": 5.6,
          "y": 2023
        },
        {
          "x": 5.82,
          "y": 2066
        },
        {
          "x": 6.03,
          "y": 2108
        },
        {
          "x": 6.34,
          "y": 2169
        },
        {
          "x": 6.55,
          "y": 2208
        },
        {
          "x": 6.87,
          "y": 2265
        },
        {
          "x": 7.08,
          "y": 2301
        },
        {
          "x": 7.29,
          "y": 2336
        },
        {
          "x": 7.61,
          "y": 2388
        },
        {
          "x": 7.82,
          "y": 2420
        },
        {
          "x": 8.13,
          "y": 2468
        },
        {
          "x": 8.34,
          "y": 2499
        },
        {
          "x": 8.66,
          "y": 2543
        },
        {
          "x": 8.87,
          "y": 2571
        },
        {
          "x": 9.08,
          "y": 2599
        },
        {
          "x": 9.4,
          "y": 2639
        },
        {
          "x": 9.61,
          "y": 2665
        },
        {
          "x": 9.92,
          "y": 2702
        },
        {
          "x": 10.13,
          "y": 2726
        },
        {
          "x": 10.35,
          "y": 2749
        },
        {
          "x": 10.66,
          "y": 2783
        },
        {
          "x": 10.87,
          "y": 2804
        },
        {
          "x": 11.19,
          "y": 2836
        },
        {
          "x": 11.4,
          "y": 2856
        },
        {
          "x": 11.72,
          "y": 2885
        },
        {
          "x": 11.93,
          "y": 2903
        },
        {
          "x": 12.14,
          "y": 2921
        },
        {
          "x": 12.45,
          "y": 2947
        },
        {
          "x": 12.66,
          "y": 2964
        },
        {
          "x": 12.98,
          "y": 2989
        },
        {
          "x": 13.19,
          "y": 3004
        }
      ],
      "efficiency": 319.9,
      "bestEfficiency": 472.8,
      "peak": 3004,
      "sweetSpotPower": 2.8
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite",
      "points": [
        {
          "x": 1.13,
          "y": 405
        },
        {
          "x": 1.34,
          "y": 500
        },
        {
          "x": 1.66,
          "y": 639
        },
        {
          "x": 1.87,
          "y": 728
        },
        {
          "x": 2.18,
          "y": 858
        },
        {
          "x": 2.39,
          "y": 942
        },
        {
          "x": 2.6,
          "y": 1023
        },
        {
          "x": 2.92,
          "y": 1140
        },
        {
          "x": 3.13,
          "y": 1215
        },
        {
          "x": 3.45,
          "y": 1322
        },
        {
          "x": 3.66,
          "y": 1390
        },
        {
          "x": 3.97,
          "y": 1488
        },
        {
          "x": 4.19,
          "y": 1550
        },
        {
          "x": 4.4,
          "y": 1609
        },
        {
          "x": 4.71,
          "y": 1694
        },
        {
          "x": 4.92,
          "y": 1748
        },
        {
          "x": 5.24,
          "y": 1824
        },
        {
          "x": 5.45,
          "y": 1872
        },
        {
          "x": 5.66,
          "y": 1918
        },
        {
          "x": 5.98,
          "y": 1982
        },
        {
          "x": 6.19,
          "y": 2023
        },
        {
          "x": 6.5,
          "y": 2081
        },
        {
          "x": 6.71,
          "y": 2117
        },
        {
          "x": 7.03,
          "y": 2168
        },
        {
          "x": 7.24,
          "y": 2199
        },
        {
          "x": 7.45,
          "y": 2230
        },
        {
          "x": 7.77,
          "y": 2272
        },
        {
          "x": 7.98,
          "y": 2299
        },
        {
          "x": 8.29,
          "y": 2336
        },
        {
          "x": 8.5,
          "y": 2359
        },
        {
          "x": 8.72,
          "y": 2381
        },
        {
          "x": 9.03,
          "y": 2412
        },
        {
          "x": 9.24,
          "y": 2432
        },
        {
          "x": 9.56,
          "y": 2459
        },
        {
          "x": 9.77,
          "y": 2475
        },
        {
          "x": 10.09,
          "y": 2499
        },
        {
          "x": 10.3,
          "y": 2513
        },
        {
          "x": 10.51,
          "y": 2527
        },
        {
          "x": 10.82,
          "y": 2546
        },
        {
          "x": 11.03,
          "y": 2558
        },
        {
          "x": 11.35,
          "y": 2575
        },
        {
          "x": 11.56,
          "y": 2586
        }
      ],
      "efficiency": 318.9,
      "bestEfficiency": 394.1,
      "peak": 2586,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Elite (8533)",
      "points": [
        {
          "x": 1.13,
          "y": 402
        },
        {
          "x": 1.34,
          "y": 498
        },
        {
          "x": 1.64,
          "y": 636
        },
        {
          "x": 1.85,
          "y": 725
        },
        {
          "x": 2.16,
          "y": 852
        },
        {
          "x": 2.36,
          "y": 933
        },
        {
          "x": 2.57,
          "y": 1012
        },
        {
          "x": 2.87,
          "y": 1124
        },
        {
          "x": 3.08,
          "y": 1196
        },
        {
          "x": 3.39,
          "y": 1298
        },
        {
          "x": 3.59,
          "y": 1364
        },
        {
          "x": 3.9,
          "y": 1457
        },
        {
          "x": 4.11,
          "y": 1516
        },
        {
          "x": 4.31,
          "y": 1572
        },
        {
          "x": 4.62,
          "y": 1653
        },
        {
          "x": 4.82,
          "y": 1704
        },
        {
          "x": 5.13,
          "y": 1777
        },
        {
          "x": 5.34,
          "y": 1822
        },
        {
          "x": 5.54,
          "y": 1866
        },
        {
          "x": 5.85,
          "y": 1929
        },
        {
          "x": 6.06,
          "y": 1968
        },
        {
          "x": 6.36,
          "y": 2024
        },
        {
          "x": 6.57,
          "y": 2059
        },
        {
          "x": 6.88,
          "y": 2108
        },
        {
          "x": 7.08,
          "y": 2140
        },
        {
          "x": 7.29,
          "y": 2170
        },
        {
          "x": 7.6,
          "y": 2212
        },
        {
          "x": 7.8,
          "y": 2238
        },
        {
          "x": 8.11,
          "y": 2276
        },
        {
          "x": 8.31,
          "y": 2299
        },
        {
          "x": 8.52,
          "y": 2322
        },
        {
          "x": 8.83,
          "y": 2353
        },
        {
          "x": 9.03,
          "y": 2373
        },
        {
          "x": 9.34,
          "y": 2401
        },
        {
          "x": 9.55,
          "y": 2419
        },
        {
          "x": 9.85,
          "y": 2443
        },
        {
          "x": 10.06,
          "y": 2459
        },
        {
          "x": 10.26,
          "y": 2474
        },
        {
          "x": 10.57,
          "y": 2494
        },
        {
          "x": 10.78,
          "y": 2507
        },
        {
          "x": 11.08,
          "y": 2526
        },
        {
          "x": 11.29,
          "y": 2537
        }
      ],
      "efficiency": 318.4,
      "bestEfficiency": 395.3,
      "peak": 2537,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen5",
      "points": [
        {
          "x": 1.03,
          "y": 382
        },
        {
          "x": 1.2,
          "y": 447
        },
        {
          "x": 1.45,
          "y": 543
        },
        {
          "x": 1.62,
          "y": 605
        },
        {
          "x": 1.87,
          "y": 696
        },
        {
          "x": 2.03,
          "y": 756
        },
        {
          "x": 2.2,
          "y": 813
        },
        {
          "x": 2.45,
          "y": 898
        },
        {
          "x": 2.62,
          "y": 952
        },
        {
          "x": 2.87,
          "y": 1031
        },
        {
          "x": 3.04,
          "y": 1082
        },
        {
          "x": 3.29,
          "y": 1155
        },
        {
          "x": 3.46,
          "y": 1202
        },
        {
          "x": 3.62,
          "y": 1248
        },
        {
          "x": 3.87,
          "y": 1313
        },
        {
          "x": 4.04,
          "y": 1355
        },
        {
          "x": 4.29,
          "y": 1415
        },
        {
          "x": 4.46,
          "y": 1454
        },
        {
          "x": 4.63,
          "y": 1491
        },
        {
          "x": 4.88,
          "y": 1543
        },
        {
          "x": 5.04,
          "y": 1577
        },
        {
          "x": 5.3,
          "y": 1625
        },
        {
          "x": 5.46,
          "y": 1655
        },
        {
          "x": 5.71,
          "y": 1698
        },
        {
          "x": 5.88,
          "y": 1725
        },
        {
          "x": 6.05,
          "y": 1751
        },
        {
          "x": 6.3,
          "y": 1789
        },
        {
          "x": 6.47,
          "y": 1812
        },
        {
          "x": 6.72,
          "y": 1845
        },
        {
          "x": 6.88,
          "y": 1866
        },
        {
          "x": 7.05,
          "y": 1886
        },
        {
          "x": 7.3,
          "y": 1914
        },
        {
          "x": 7.47,
          "y": 1932
        },
        {
          "x": 7.72,
          "y": 1957
        },
        {
          "x": 7.89,
          "y": 1973
        },
        {
          "x": 8.14,
          "y": 1995
        },
        {
          "x": 8.31,
          "y": 2009
        },
        {
          "x": 8.47,
          "y": 2022
        },
        {
          "x": 8.72,
          "y": 2041
        },
        {
          "x": 8.89,
          "y": 2053
        },
        {
          "x": 9.14,
          "y": 2069
        },
        {
          "x": 9.31,
          "y": 2080
        }
      ],
      "efficiency": 307.3,
      "bestEfficiency": 374.5,
      "peak": 2080,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "联发科",
      "model": "天玑 8400-MAX",
      "points": [
        {
          "x": 0.63,
          "y": 337
        },
        {
          "x": 0.77,
          "y": 392
        },
        {
          "x": 0.98,
          "y": 469
        },
        {
          "x": 1.12,
          "y": 518
        },
        {
          "x": 1.33,
          "y": 587
        },
        {
          "x": 1.47,
          "y": 630
        },
        {
          "x": 1.61,
          "y": 671
        },
        {
          "x": 1.83,
          "y": 730
        },
        {
          "x": 1.97,
          "y": 767
        },
        {
          "x": 2.18,
          "y": 820
        },
        {
          "x": 2.32,
          "y": 853
        },
        {
          "x": 2.53,
          "y": 900
        },
        {
          "x": 2.67,
          "y": 929
        },
        {
          "x": 2.81,
          "y": 957
        },
        {
          "x": 3.02,
          "y": 997
        },
        {
          "x": 3.16,
          "y": 1022
        },
        {
          "x": 3.37,
          "y": 1058
        },
        {
          "x": 3.51,
          "y": 1080
        },
        {
          "x": 3.65,
          "y": 1102
        },
        {
          "x": 3.86,
          "y": 1132
        },
        {
          "x": 4,
          "y": 1151
        },
        {
          "x": 4.22,
          "y": 1179
        },
        {
          "x": 4.36,
          "y": 1196
        },
        {
          "x": 4.57,
          "y": 1220
        },
        {
          "x": 4.71,
          "y": 1235
        },
        {
          "x": 4.85,
          "y": 1250
        },
        {
          "x": 5.06,
          "y": 1271
        },
        {
          "x": 5.2,
          "y": 1284
        },
        {
          "x": 5.41,
          "y": 1302
        },
        {
          "x": 5.55,
          "y": 1314
        },
        {
          "x": 5.69,
          "y": 1325
        },
        {
          "x": 5.9,
          "y": 1340
        },
        {
          "x": 6.04,
          "y": 1350
        },
        {
          "x": 6.25,
          "y": 1364
        },
        {
          "x": 6.39,
          "y": 1373
        },
        {
          "x": 6.61,
          "y": 1386
        },
        {
          "x": 6.75,
          "y": 1394
        },
        {
          "x": 6.89,
          "y": 1401
        },
        {
          "x": 7.1,
          "y": 1412
        },
        {
          "x": 7.24,
          "y": 1419
        },
        {
          "x": 7.45,
          "y": 1428
        },
        {
          "x": 7.59,
          "y": 1434
        }
      ],
      "efficiency": 305.6,
      "bestEfficiency": 534.9,
      "peak": 1434,
      "sweetSpotPower": 0.6
    },
    {
      "brand": "苹果",
      "model": "A18",
      "points": [
        {
          "x": 2.81,
          "y": 966
        },
        {
          "x": 4.52,
          "y": 1281
        },
        {
          "x": 9.31,
          "y": 1916
        }
      ],
      "efficiency": 277.7,
      "bestEfficiency": 343.8,
      "peak": 1916,
      "sweetSpotPower": 2.8
    },
    {
      "brand": "苹果",
      "model": "A18 Pro",
      "points": [
        {
          "x": 2.61,
          "y": 929
        },
        {
          "x": 4.89,
          "y": 1420
        },
        {
          "x": 11.63,
          "y": 2132
        }
      ],
      "efficiency": 276.5,
      "bestEfficiency": 355.9,
      "peak": 2132,
      "sweetSpotPower": 2.6
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen3",
      "points": [
        {
          "x": 1.51,
          "y": 469
        },
        {
          "x": 1.65,
          "y": 517
        },
        {
          "x": 1.86,
          "y": 586
        },
        {
          "x": 1.99,
          "y": 631
        },
        {
          "x": 2.2,
          "y": 695
        },
        {
          "x": 2.34,
          "y": 736
        },
        {
          "x": 2.48,
          "y": 776
        },
        {
          "x": 2.69,
          "y": 834
        },
        {
          "x": 2.82,
          "y": 871
        },
        {
          "x": 3.03,
          "y": 924
        },
        {
          "x": 3.17,
          "y": 958
        },
        {
          "x": 3.38,
          "y": 1008
        },
        {
          "x": 3.52,
          "y": 1040
        },
        {
          "x": 3.65,
          "y": 1070
        },
        {
          "x": 3.86,
          "y": 1115
        },
        {
          "x": 4,
          "y": 1143
        },
        {
          "x": 4.21,
          "y": 1184
        },
        {
          "x": 4.35,
          "y": 1211
        },
        {
          "x": 4.49,
          "y": 1236
        },
        {
          "x": 4.69,
          "y": 1273
        },
        {
          "x": 4.83,
          "y": 1297
        },
        {
          "x": 5.04,
          "y": 1331
        },
        {
          "x": 5.18,
          "y": 1353
        },
        {
          "x": 5.38,
          "y": 1384
        },
        {
          "x": 5.52,
          "y": 1405
        },
        {
          "x": 5.66,
          "y": 1424
        },
        {
          "x": 5.87,
          "y": 1453
        },
        {
          "x": 6.01,
          "y": 1471
        },
        {
          "x": 6.22,
          "y": 1497
        },
        {
          "x": 6.35,
          "y": 1514
        },
        {
          "x": 6.49,
          "y": 1531
        },
        {
          "x": 6.7,
          "y": 1554
        },
        {
          "x": 6.84,
          "y": 1569
        },
        {
          "x": 7.05,
          "y": 1591
        },
        {
          "x": 7.18,
          "y": 1605
        },
        {
          "x": 7.39,
          "y": 1625
        },
        {
          "x": 7.53,
          "y": 1638
        },
        {
          "x": 7.67,
          "y": 1651
        },
        {
          "x": 7.88,
          "y": 1669
        },
        {
          "x": 8.01,
          "y": 1681
        },
        {
          "x": 8.22,
          "y": 1698
        },
        {
          "x": 8.36,
          "y": 1708
        }
      ],
      "efficiency": 265.6,
      "bestEfficiency": 317.1,
      "peak": 1708,
      "sweetSpotPower": 2
    },
    {
      "brand": "小米",
      "model": "玄戒 O1",
      "points": [
        {
          "x": 1.37,
          "y": 411
        },
        {
          "x": 1.65,
          "y": 517
        },
        {
          "x": 2.08,
          "y": 670
        },
        {
          "x": 2.36,
          "y": 766
        },
        {
          "x": 2.79,
          "y": 904
        },
        {
          "x": 3.07,
          "y": 991
        },
        {
          "x": 3.36,
          "y": 1075
        },
        {
          "x": 3.78,
          "y": 1194
        },
        {
          "x": 4.06,
          "y": 1269
        },
        {
          "x": 4.49,
          "y": 1377
        },
        {
          "x": 4.77,
          "y": 1445
        },
        {
          "x": 5.2,
          "y": 1541
        },
        {
          "x": 5.48,
          "y": 1602
        },
        {
          "x": 5.77,
          "y": 1661
        },
        {
          "x": 6.19,
          "y": 1744
        },
        {
          "x": 6.48,
          "y": 1797
        },
        {
          "x": 6.9,
          "y": 1872
        },
        {
          "x": 7.18,
          "y": 1919
        },
        {
          "x": 7.47,
          "y": 1965
        },
        {
          "x": 7.89,
          "y": 2029
        },
        {
          "x": 8.18,
          "y": 2070
        },
        {
          "x": 8.6,
          "y": 2127
        },
        {
          "x": 8.89,
          "y": 2164
        },
        {
          "x": 9.31,
          "y": 2216
        },
        {
          "x": 9.6,
          "y": 2248
        },
        {
          "x": 9.88,
          "y": 2280
        },
        {
          "x": 10.3,
          "y": 2324
        },
        {
          "x": 10.59,
          "y": 2352
        },
        {
          "x": 11.01,
          "y": 2392
        },
        {
          "x": 11.3,
          "y": 2417
        },
        {
          "x": 11.58,
          "y": 2441
        },
        {
          "x": 12.01,
          "y": 2476
        },
        {
          "x": 12.29,
          "y": 2497
        },
        {
          "x": 12.72,
          "y": 2528
        },
        {
          "x": 13,
          "y": 2547
        },
        {
          "x": 13.42,
          "y": 2574
        },
        {
          "x": 13.71,
          "y": 2592
        },
        {
          "x": 13.99,
          "y": 2608
        },
        {
          "x": 14.42,
          "y": 2631
        },
        {
          "x": 14.7,
          "y": 2646
        },
        {
          "x": 15.13,
          "y": 2667
        },
        {
          "x": 15.41,
          "y": 2680
        }
      ],
      "efficiency": 251.9,
      "bestEfficiency": 324.6,
      "peak": 2680,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "苹果",
      "model": "A17 Pro",
      "points": [
        {
          "x": 0.91,
          "y": 192
        },
        {
          "x": 1.08,
          "y": 247
        },
        {
          "x": 1.34,
          "y": 329
        },
        {
          "x": 1.52,
          "y": 384
        },
        {
          "x": 1.77,
          "y": 466
        },
        {
          "x": 1.95,
          "y": 519
        },
        {
          "x": 2.12,
          "y": 572
        },
        {
          "x": 2.38,
          "y": 650
        },
        {
          "x": 2.55,
          "y": 702
        },
        {
          "x": 2.81,
          "y": 777
        },
        {
          "x": 2.99,
          "y": 825
        },
        {
          "x": 3.24,
          "y": 896
        },
        {
          "x": 3.42,
          "y": 942
        },
        {
          "x": 3.59,
          "y": 987
        },
        {
          "x": 3.85,
          "y": 1052
        },
        {
          "x": 4.02,
          "y": 1094
        },
        {
          "x": 4.28,
          "y": 1154
        },
        {
          "x": 4.46,
          "y": 1192
        },
        {
          "x": 4.63,
          "y": 1229
        },
        {
          "x": 4.89,
          "y": 1282
        },
        {
          "x": 5.06,
          "y": 1316
        },
        {
          "x": 5.32,
          "y": 1364
        },
        {
          "x": 5.49,
          "y": 1395
        },
        {
          "x": 5.75,
          "y": 1438
        },
        {
          "x": 5.92,
          "y": 1466
        },
        {
          "x": 6.1,
          "y": 1492
        },
        {
          "x": 6.36,
          "y": 1529
        },
        {
          "x": 6.53,
          "y": 1553
        },
        {
          "x": 6.79,
          "y": 1586
        },
        {
          "x": 6.96,
          "y": 1606
        },
        {
          "x": 7.14,
          "y": 1626
        },
        {
          "x": 7.39,
          "y": 1654
        },
        {
          "x": 7.57,
          "y": 1671
        },
        {
          "x": 7.83,
          "y": 1696
        },
        {
          "x": 8,
          "y": 1711
        },
        {
          "x": 8.26,
          "y": 1732
        },
        {
          "x": 8.43,
          "y": 1746
        },
        {
          "x": 8.61,
          "y": 1758
        },
        {
          "x": 8.86,
          "y": 1776
        },
        {
          "x": 9.04,
          "y": 1787
        },
        {
          "x": 9.3,
          "y": 1802
        },
        {
          "x": 9.47,
          "y": 1812
        }
      ],
      "efficiency": 243.7,
      "bestEfficiency": 276.5,
      "peak": 1812,
      "sweetSpotPower": 3.2
    },
    {
      "brand": "三星",
      "model": "Exynos 2400",
      "points": [
        {
          "x": 2.03,
          "y": 603
        },
        {
          "x": 2.21,
          "y": 653
        },
        {
          "x": 2.47,
          "y": 727
        },
        {
          "x": 2.64,
          "y": 775
        },
        {
          "x": 2.91,
          "y": 845
        },
        {
          "x": 3.08,
          "y": 891
        },
        {
          "x": 3.26,
          "y": 936
        },
        {
          "x": 3.52,
          "y": 1000
        },
        {
          "x": 3.69,
          "y": 1042
        },
        {
          "x": 3.96,
          "y": 1103
        },
        {
          "x": 4.13,
          "y": 1142
        },
        {
          "x": 4.39,
          "y": 1199
        },
        {
          "x": 4.57,
          "y": 1235
        },
        {
          "x": 4.74,
          "y": 1271
        },
        {
          "x": 5.01,
          "y": 1322
        },
        {
          "x": 5.18,
          "y": 1355
        },
        {
          "x": 5.45,
          "y": 1402
        },
        {
          "x": 5.62,
          "y": 1432
        },
        {
          "x": 5.8,
          "y": 1461
        },
        {
          "x": 6.06,
          "y": 1503
        },
        {
          "x": 6.23,
          "y": 1529
        },
        {
          "x": 6.5,
          "y": 1568
        },
        {
          "x": 6.67,
          "y": 1592
        },
        {
          "x": 6.93,
          "y": 1627
        },
        {
          "x": 7.11,
          "y": 1649
        },
        {
          "x": 7.28,
          "y": 1671
        },
        {
          "x": 7.55,
          "y": 1701
        },
        {
          "x": 7.72,
          "y": 1720
        },
        {
          "x": 7.99,
          "y": 1748
        },
        {
          "x": 8.16,
          "y": 1766
        },
        {
          "x": 8.34,
          "y": 1782
        },
        {
          "x": 8.6,
          "y": 1806
        },
        {
          "x": 8.77,
          "y": 1822
        },
        {
          "x": 9.04,
          "y": 1843
        },
        {
          "x": 9.21,
          "y": 1857
        },
        {
          "x": 9.47,
          "y": 1876
        },
        {
          "x": 9.65,
          "y": 1889
        },
        {
          "x": 9.82,
          "y": 1900
        },
        {
          "x": 10.09,
          "y": 1917
        },
        {
          "x": 10.26,
          "y": 1928
        },
        {
          "x": 10.52,
          "y": 1943
        },
        {
          "x": 10.7,
          "y": 1952
        }
      ],
      "efficiency": 242.7,
      "bestEfficiency": 297,
      "peak": 1952,
      "sweetSpotPower": 2
    },
    {
      "brand": "联发科",
      "model": "天玑 9300+",
      "points": [
        {
          "x": 1.88,
          "y": 507
        },
        {
          "x": 2.06,
          "y": 565
        },
        {
          "x": 2.33,
          "y": 649
        },
        {
          "x": 2.52,
          "y": 704
        },
        {
          "x": 2.79,
          "y": 783
        },
        {
          "x": 2.97,
          "y": 834
        },
        {
          "x": 3.15,
          "y": 883
        },
        {
          "x": 3.42,
          "y": 955
        },
        {
          "x": 3.61,
          "y": 1001
        },
        {
          "x": 3.88,
          "y": 1067
        },
        {
          "x": 4.06,
          "y": 1110
        },
        {
          "x": 4.33,
          "y": 1171
        },
        {
          "x": 4.51,
          "y": 1210
        },
        {
          "x": 4.7,
          "y": 1248
        },
        {
          "x": 4.97,
          "y": 1303
        },
        {
          "x": 5.15,
          "y": 1338
        },
        {
          "x": 5.42,
          "y": 1388
        },
        {
          "x": 5.6,
          "y": 1420
        },
        {
          "x": 5.78,
          "y": 1451
        },
        {
          "x": 6.06,
          "y": 1495
        },
        {
          "x": 6.24,
          "y": 1523
        },
        {
          "x": 6.51,
          "y": 1563
        },
        {
          "x": 6.69,
          "y": 1589
        },
        {
          "x": 6.97,
          "y": 1625
        },
        {
          "x": 7.15,
          "y": 1649
        },
        {
          "x": 7.33,
          "y": 1671
        },
        {
          "x": 7.6,
          "y": 1703
        },
        {
          "x": 7.78,
          "y": 1723
        },
        {
          "x": 8.05,
          "y": 1752
        },
        {
          "x": 8.24,
          "y": 1770
        },
        {
          "x": 8.42,
          "y": 1788
        },
        {
          "x": 8.69,
          "y": 1813
        },
        {
          "x": 8.87,
          "y": 1828
        },
        {
          "x": 9.14,
          "y": 1851
        },
        {
          "x": 9.33,
          "y": 1865
        },
        {
          "x": 9.6,
          "y": 1885
        },
        {
          "x": 9.78,
          "y": 1898
        },
        {
          "x": 9.96,
          "y": 1910
        },
        {
          "x": 10.23,
          "y": 1928
        },
        {
          "x": 10.42,
          "y": 1939
        },
        {
          "x": 10.69,
          "y": 1954
        },
        {
          "x": 10.87,
          "y": 1964
        }
      ],
      "efficiency": 238.6,
      "bestEfficiency": 280.8,
      "peak": 1964,
      "sweetSpotPower": 3
    },
    {
      "brand": "联发科",
      "model": "天玑 8300Ultra",
      "points": [
        {
          "x": 1.16,
          "y": 272
        },
        {
          "x": 1.26,
          "y": 301
        },
        {
          "x": 1.41,
          "y": 344
        },
        {
          "x": 1.51,
          "y": 372
        },
        {
          "x": 1.67,
          "y": 415
        },
        {
          "x": 1.77,
          "y": 443
        },
        {
          "x": 1.87,
          "y": 471
        },
        {
          "x": 2.02,
          "y": 512
        },
        {
          "x": 2.12,
          "y": 540
        },
        {
          "x": 2.27,
          "y": 580
        },
        {
          "x": 2.37,
          "y": 606
        },
        {
          "x": 2.53,
          "y": 645
        },
        {
          "x": 2.63,
          "y": 670
        },
        {
          "x": 2.73,
          "y": 694
        },
        {
          "x": 2.88,
          "y": 730
        },
        {
          "x": 2.98,
          "y": 754
        },
        {
          "x": 3.13,
          "y": 788
        },
        {
          "x": 3.23,
          "y": 810
        },
        {
          "x": 3.34,
          "y": 831
        },
        {
          "x": 3.49,
          "y": 862
        },
        {
          "x": 3.59,
          "y": 882
        },
        {
          "x": 3.74,
          "y": 911
        },
        {
          "x": 3.84,
          "y": 930
        },
        {
          "x": 3.99,
          "y": 957
        },
        {
          "x": 4.1,
          "y": 974
        },
        {
          "x": 4.2,
          "y": 990
        },
        {
          "x": 4.35,
          "y": 1014
        },
        {
          "x": 4.45,
          "y": 1029
        },
        {
          "x": 4.6,
          "y": 1050
        },
        {
          "x": 4.7,
          "y": 1064
        },
        {
          "x": 4.8,
          "y": 1077
        },
        {
          "x": 4.96,
          "y": 1096
        },
        {
          "x": 5.06,
          "y": 1108
        },
        {
          "x": 5.21,
          "y": 1125
        },
        {
          "x": 5.31,
          "y": 1136
        },
        {
          "x": 5.46,
          "y": 1152
        },
        {
          "x": 5.56,
          "y": 1161
        },
        {
          "x": 5.66,
          "y": 1171
        },
        {
          "x": 5.82,
          "y": 1184
        },
        {
          "x": 5.92,
          "y": 1192
        },
        {
          "x": 6.07,
          "y": 1204
        },
        {
          "x": 6.17,
          "y": 1211
        }
      ],
      "efficiency": 235.4,
      "bestEfficiency": 255.7,
      "peak": 1211,
      "sweetSpotPower": 2.4
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen2",
      "points": [
        {
          "x": 0.98,
          "y": 212
        },
        {
          "x": 1.07,
          "y": 242
        },
        {
          "x": 1.21,
          "y": 285
        },
        {
          "x": 1.31,
          "y": 314
        },
        {
          "x": 1.45,
          "y": 356
        },
        {
          "x": 1.54,
          "y": 383
        },
        {
          "x": 1.64,
          "y": 409
        },
        {
          "x": 1.78,
          "y": 448
        },
        {
          "x": 1.87,
          "y": 474
        },
        {
          "x": 2.01,
          "y": 511
        },
        {
          "x": 2.11,
          "y": 535
        },
        {
          "x": 2.25,
          "y": 570
        },
        {
          "x": 2.34,
          "y": 593
        },
        {
          "x": 2.44,
          "y": 615
        },
        {
          "x": 2.58,
          "y": 648
        },
        {
          "x": 2.67,
          "y": 669
        },
        {
          "x": 2.81,
          "y": 700
        },
        {
          "x": 2.91,
          "y": 720
        },
        {
          "x": 3,
          "y": 740
        },
        {
          "x": 3.14,
          "y": 768
        },
        {
          "x": 3.23,
          "y": 787
        },
        {
          "x": 3.38,
          "y": 814
        },
        {
          "x": 3.47,
          "y": 832
        },
        {
          "x": 3.61,
          "y": 857
        },
        {
          "x": 3.7,
          "y": 874
        },
        {
          "x": 3.8,
          "y": 890
        },
        {
          "x": 3.94,
          "y": 914
        },
        {
          "x": 4.03,
          "y": 929
        },
        {
          "x": 4.17,
          "y": 951
        },
        {
          "x": 4.27,
          "y": 966
        },
        {
          "x": 4.36,
          "y": 980
        },
        {
          "x": 4.5,
          "y": 1000
        },
        {
          "x": 4.6,
          "y": 1014
        },
        {
          "x": 4.74,
          "y": 1033
        },
        {
          "x": 4.83,
          "y": 1046
        },
        {
          "x": 4.97,
          "y": 1064
        },
        {
          "x": 5.07,
          "y": 1076
        },
        {
          "x": 5.16,
          "y": 1087
        },
        {
          "x": 5.3,
          "y": 1104
        },
        {
          "x": 5.4,
          "y": 1115
        },
        {
          "x": 5.54,
          "y": 1130
        },
        {
          "x": 5.63,
          "y": 1140
        }
      ],
      "efficiency": 234.1,
      "bestEfficiency": 254.2,
      "peak": 1140,
      "sweetSpotPower": 2
    },
    {
      "brand": "联发科",
      "model": "天玑 9400 (8533)",
      "points": [
        {
          "x": 10.84,
          "y": 2524
        }
      ],
      "efficiency": 232.8,
      "bestEfficiency": 232.8,
      "peak": 2524,
      "sweetSpotPower": 10.8
    },
    {
      "brand": "高通",
      "model": "骁龙 7+ Gen2",
      "points": [
        {
          "x": 1.11,
          "y": 233
        },
        {
          "x": 1.15,
          "y": 243
        },
        {
          "x": 1.21,
          "y": 258
        },
        {
          "x": 1.25,
          "y": 267
        },
        {
          "x": 1.3,
          "y": 282
        },
        {
          "x": 1.34,
          "y": 291
        },
        {
          "x": 1.38,
          "y": 301
        },
        {
          "x": 1.44,
          "y": 315
        },
        {
          "x": 1.48,
          "y": 324
        },
        {
          "x": 1.54,
          "y": 338
        },
        {
          "x": 1.58,
          "y": 347
        },
        {
          "x": 1.63,
          "y": 360
        },
        {
          "x": 1.67,
          "y": 369
        },
        {
          "x": 1.71,
          "y": 377
        },
        {
          "x": 1.77,
          "y": 390
        },
        {
          "x": 1.81,
          "y": 399
        },
        {
          "x": 1.87,
          "y": 411
        },
        {
          "x": 1.91,
          "y": 419
        },
        {
          "x": 1.94,
          "y": 428
        },
        {
          "x": 2,
          "y": 440
        },
        {
          "x": 2.04,
          "y": 447
        },
        {
          "x": 2.1,
          "y": 459
        },
        {
          "x": 2.14,
          "y": 467
        },
        {
          "x": 2.2,
          "y": 478
        },
        {
          "x": 2.23,
          "y": 485
        },
        {
          "x": 2.27,
          "y": 492
        },
        {
          "x": 2.33,
          "y": 503
        },
        {
          "x": 2.37,
          "y": 510
        },
        {
          "x": 2.43,
          "y": 520
        },
        {
          "x": 2.47,
          "y": 526
        },
        {
          "x": 2.51,
          "y": 533
        },
        {
          "x": 2.56,
          "y": 543
        },
        {
          "x": 2.6,
          "y": 549
        },
        {
          "x": 2.66,
          "y": 558
        },
        {
          "x": 2.7,
          "y": 564
        },
        {
          "x": 2.76,
          "y": 573
        },
        {
          "x": 2.8,
          "y": 578
        },
        {
          "x": 2.84,
          "y": 584
        },
        {
          "x": 2.89,
          "y": 592
        },
        {
          "x": 2.93,
          "y": 597
        },
        {
          "x": 2.99,
          "y": 605
        },
        {
          "x": 3.03,
          "y": 610
        }
      ],
      "efficiency": 214.6,
      "bestEfficiency": 221,
      "peak": 610,
      "sweetSpotPower": 1.7
    },
    {
      "brand": "高通",
      "model": "骁龙 8s Gen3",
      "points": [
        {
          "x": 0.93,
          "y": 274
        },
        {
          "x": 1.07,
          "y": 313
        },
        {
          "x": 1.29,
          "y": 368
        },
        {
          "x": 1.43,
          "y": 403
        },
        {
          "x": 1.64,
          "y": 452
        },
        {
          "x": 1.79,
          "y": 484
        },
        {
          "x": 1.93,
          "y": 514
        },
        {
          "x": 2.14,
          "y": 556
        },
        {
          "x": 2.29,
          "y": 583
        },
        {
          "x": 2.5,
          "y": 622
        },
        {
          "x": 2.64,
          "y": 646
        },
        {
          "x": 2.86,
          "y": 681
        },
        {
          "x": 3,
          "y": 703
        },
        {
          "x": 3.14,
          "y": 724
        },
        {
          "x": 3.36,
          "y": 753
        },
        {
          "x": 3.5,
          "y": 772
        },
        {
          "x": 3.72,
          "y": 799
        },
        {
          "x": 3.86,
          "y": 816
        },
        {
          "x": 4,
          "y": 833
        },
        {
          "x": 4.22,
          "y": 856
        },
        {
          "x": 4.36,
          "y": 870
        },
        {
          "x": 4.57,
          "y": 891
        },
        {
          "x": 4.71,
          "y": 904
        },
        {
          "x": 4.93,
          "y": 923
        },
        {
          "x": 5.07,
          "y": 935
        },
        {
          "x": 5.21,
          "y": 946
        },
        {
          "x": 5.43,
          "y": 963
        },
        {
          "x": 5.57,
          "y": 973
        },
        {
          "x": 5.79,
          "y": 987
        },
        {
          "x": 5.93,
          "y": 997
        },
        {
          "x": 6.07,
          "y": 1005
        },
        {
          "x": 6.29,
          "y": 1018
        },
        {
          "x": 6.43,
          "y": 1026
        },
        {
          "x": 6.64,
          "y": 1037
        },
        {
          "x": 6.79,
          "y": 1044
        },
        {
          "x": 7,
          "y": 1055
        },
        {
          "x": 7.14,
          "y": 1061
        },
        {
          "x": 7.29,
          "y": 1067
        },
        {
          "x": 7.5,
          "y": 1076
        },
        {
          "x": 7.64,
          "y": 1082
        },
        {
          "x": 7.86,
          "y": 1089
        },
        {
          "x": 8,
          "y": 1094
        }
      ],
      "efficiency": 204.6,
      "bestEfficiency": 294.6,
      "peak": 1094,
      "sweetSpotPower": 0.9
    },
    {
      "brand": "高通",
      "model": "骁龙 8+ Gen1",
      "points": [
        {
          "x": 1.31,
          "y": 256
        },
        {
          "x": 1.4,
          "y": 275
        },
        {
          "x": 1.53,
          "y": 304
        },
        {
          "x": 1.62,
          "y": 323
        },
        {
          "x": 1.76,
          "y": 352
        },
        {
          "x": 1.84,
          "y": 370
        },
        {
          "x": 1.93,
          "y": 389
        },
        {
          "x": 2.07,
          "y": 417
        },
        {
          "x": 2.16,
          "y": 435
        },
        {
          "x": 2.29,
          "y": 462
        },
        {
          "x": 2.38,
          "y": 479
        },
        {
          "x": 2.51,
          "y": 505
        },
        {
          "x": 2.6,
          "y": 522
        },
        {
          "x": 2.69,
          "y": 539
        },
        {
          "x": 2.82,
          "y": 563
        },
        {
          "x": 2.91,
          "y": 579
        },
        {
          "x": 3.05,
          "y": 602
        },
        {
          "x": 3.14,
          "y": 617
        },
        {
          "x": 3.23,
          "y": 632
        },
        {
          "x": 3.36,
          "y": 653
        },
        {
          "x": 3.45,
          "y": 667
        },
        {
          "x": 3.58,
          "y": 687
        },
        {
          "x": 3.67,
          "y": 700
        },
        {
          "x": 3.8,
          "y": 719
        },
        {
          "x": 3.89,
          "y": 731
        },
        {
          "x": 3.98,
          "y": 743
        },
        {
          "x": 4.12,
          "y": 760
        },
        {
          "x": 4.21,
          "y": 771
        },
        {
          "x": 4.34,
          "y": 787
        },
        {
          "x": 4.43,
          "y": 797
        },
        {
          "x": 4.52,
          "y": 807
        },
        {
          "x": 4.65,
          "y": 821
        },
        {
          "x": 4.74,
          "y": 830
        },
        {
          "x": 4.87,
          "y": 843
        },
        {
          "x": 4.96,
          "y": 851
        },
        {
          "x": 5.1,
          "y": 863
        },
        {
          "x": 5.19,
          "y": 871
        },
        {
          "x": 5.27,
          "y": 878
        },
        {
          "x": 5.41,
          "y": 889
        },
        {
          "x": 5.5,
          "y": 895
        },
        {
          "x": 5.63,
          "y": 905
        },
        {
          "x": 5.72,
          "y": 911
        }
      ],
      "efficiency": 187.6,
      "bestEfficiency": 201.7,
      "peak": 911,
      "sweetSpotPower": 2.3
    },
    {
      "brand": "联发科",
      "model": "天玑 9200+",
      "points": [
        {
          "x": 2.1,
          "y": 487
        },
        {
          "x": 2.31,
          "y": 545
        },
        {
          "x": 2.62,
          "y": 627
        },
        {
          "x": 2.82,
          "y": 678
        },
        {
          "x": 3.13,
          "y": 750
        },
        {
          "x": 3.34,
          "y": 796
        },
        {
          "x": 3.54,
          "y": 839
        },
        {
          "x": 3.85,
          "y": 899
        },
        {
          "x": 4.06,
          "y": 937
        },
        {
          "x": 4.37,
          "y": 991
        },
        {
          "x": 4.58,
          "y": 1024
        },
        {
          "x": 4.88,
          "y": 1071
        },
        {
          "x": 5.09,
          "y": 1101
        },
        {
          "x": 5.3,
          "y": 1128
        },
        {
          "x": 5.61,
          "y": 1167
        },
        {
          "x": 5.81,
          "y": 1191
        },
        {
          "x": 6.12,
          "y": 1225
        },
        {
          "x": 6.33,
          "y": 1247
        },
        {
          "x": 6.53,
          "y": 1267
        },
        {
          "x": 6.84,
          "y": 1295
        },
        {
          "x": 7.05,
          "y": 1312
        },
        {
          "x": 7.36,
          "y": 1337
        },
        {
          "x": 7.57,
          "y": 1352
        },
        {
          "x": 7.88,
          "y": 1373
        },
        {
          "x": 8.08,
          "y": 1386
        },
        {
          "x": 8.29,
          "y": 1399
        },
        {
          "x": 8.6,
          "y": 1416
        },
        {
          "x": 8.8,
          "y": 1427
        },
        {
          "x": 9.11,
          "y": 1442
        },
        {
          "x": 9.32,
          "y": 1452
        },
        {
          "x": 9.53,
          "y": 1461
        },
        {
          "x": 9.83,
          "y": 1473
        },
        {
          "x": 10.04,
          "y": 1481
        },
        {
          "x": 10.35,
          "y": 1492
        },
        {
          "x": 10.56,
          "y": 1498
        },
        {
          "x": 10.87,
          "y": 1508
        },
        {
          "x": 11.07,
          "y": 1513
        },
        {
          "x": 11.28,
          "y": 1519
        },
        {
          "x": 11.59,
          "y": 1526
        },
        {
          "x": 11.79,
          "y": 1531
        },
        {
          "x": 12.1,
          "y": 1538
        },
        {
          "x": 12.31,
          "y": 1542
        }
      ],
      "efficiency": 185.3,
      "bestEfficiency": 240.4,
      "peak": 1542,
      "sweetSpotPower": 2.8
    },
    {
      "brand": "联发科",
      "model": "天玑 8100",
      "points": [
        {
          "x": 0.77,
          "y": 142
        },
        {
          "x": 0.82,
          "y": 152
        },
        {
          "x": 0.89,
          "y": 166
        },
        {
          "x": 0.93,
          "y": 176
        },
        {
          "x": 1,
          "y": 190
        },
        {
          "x": 1.05,
          "y": 199
        },
        {
          "x": 1.09,
          "y": 208
        },
        {
          "x": 1.16,
          "y": 221
        },
        {
          "x": 1.21,
          "y": 229
        },
        {
          "x": 1.28,
          "y": 242
        },
        {
          "x": 1.32,
          "y": 250
        },
        {
          "x": 1.39,
          "y": 262
        },
        {
          "x": 1.44,
          "y": 270
        },
        {
          "x": 1.48,
          "y": 278
        },
        {
          "x": 1.55,
          "y": 290
        },
        {
          "x": 1.6,
          "y": 297
        },
        {
          "x": 1.67,
          "y": 309
        },
        {
          "x": 1.71,
          "y": 316
        },
        {
          "x": 1.76,
          "y": 323
        },
        {
          "x": 1.83,
          "y": 334
        },
        {
          "x": 1.88,
          "y": 341
        },
        {
          "x": 1.94,
          "y": 351
        },
        {
          "x": 1.99,
          "y": 357
        },
        {
          "x": 2.06,
          "y": 367
        },
        {
          "x": 2.11,
          "y": 374
        },
        {
          "x": 2.15,
          "y": 380
        },
        {
          "x": 2.22,
          "y": 389
        },
        {
          "x": 2.27,
          "y": 396
        },
        {
          "x": 2.34,
          "y": 405
        },
        {
          "x": 2.38,
          "y": 410
        },
        {
          "x": 2.43,
          "y": 416
        },
        {
          "x": 2.5,
          "y": 425
        },
        {
          "x": 2.54,
          "y": 430
        },
        {
          "x": 2.61,
          "y": 439
        },
        {
          "x": 2.66,
          "y": 444
        },
        {
          "x": 2.73,
          "y": 452
        },
        {
          "x": 2.77,
          "y": 457
        },
        {
          "x": 2.82,
          "y": 462
        },
        {
          "x": 2.89,
          "y": 470
        },
        {
          "x": 2.93,
          "y": 475
        },
        {
          "x": 3,
          "y": 482
        },
        {
          "x": 3.05,
          "y": 487
        }
      ],
      "efficiency": 178.6,
      "bestEfficiency": 190.8,
      "peak": 487,
      "sweetSpotPower": 1.1
    },
    {
      "brand": "谷歌",
      "model": "Tensor G3",
      "points": [
        {
          "x": 1.25,
          "y": 168
        },
        {
          "x": 1.35,
          "y": 195
        },
        {
          "x": 1.49,
          "y": 235
        },
        {
          "x": 1.59,
          "y": 260
        },
        {
          "x": 1.73,
          "y": 297
        },
        {
          "x": 1.83,
          "y": 321
        },
        {
          "x": 1.93,
          "y": 344
        },
        {
          "x": 2.07,
          "y": 379
        },
        {
          "x": 2.17,
          "y": 401
        },
        {
          "x": 2.32,
          "y": 433
        },
        {
          "x": 2.41,
          "y": 453
        },
        {
          "x": 2.56,
          "y": 484
        },
        {
          "x": 2.66,
          "y": 503
        },
        {
          "x": 2.75,
          "y": 522
        },
        {
          "x": 2.9,
          "y": 550
        },
        {
          "x": 3,
          "y": 568
        },
        {
          "x": 3.14,
          "y": 594
        },
        {
          "x": 3.24,
          "y": 611
        },
        {
          "x": 3.33,
          "y": 628
        },
        {
          "x": 3.48,
          "y": 652
        },
        {
          "x": 3.58,
          "y": 667
        },
        {
          "x": 3.72,
          "y": 690
        },
        {
          "x": 3.82,
          "y": 705
        },
        {
          "x": 3.97,
          "y": 726
        },
        {
          "x": 4.06,
          "y": 740
        },
        {
          "x": 4.16,
          "y": 753
        },
        {
          "x": 4.3,
          "y": 773
        },
        {
          "x": 4.4,
          "y": 786
        },
        {
          "x": 4.55,
          "y": 804
        },
        {
          "x": 4.64,
          "y": 816
        },
        {
          "x": 4.74,
          "y": 828
        },
        {
          "x": 4.89,
          "y": 845
        },
        {
          "x": 4.98,
          "y": 856
        },
        {
          "x": 5.13,
          "y": 872
        },
        {
          "x": 5.23,
          "y": 882
        },
        {
          "x": 5.37,
          "y": 897
        },
        {
          "x": 5.47,
          "y": 907
        },
        {
          "x": 5.57,
          "y": 917
        },
        {
          "x": 5.71,
          "y": 931
        },
        {
          "x": 5.81,
          "y": 940
        },
        {
          "x": 5.95,
          "y": 953
        },
        {
          "x": 6.05,
          "y": 961
        }
      ],
      "efficiency": 175.7,
      "bestEfficiency": 189.8,
      "peak": 961,
      "sweetSpotPower": 2.8
    },
    {
      "brand": "谷歌",
      "model": "Tensor G4",
      "points": [
        {
          "x": 1.04,
          "y": 158
        },
        {
          "x": 1.16,
          "y": 185
        },
        {
          "x": 1.34,
          "y": 224
        },
        {
          "x": 1.46,
          "y": 250
        },
        {
          "x": 1.65,
          "y": 288
        },
        {
          "x": 1.77,
          "y": 313
        },
        {
          "x": 1.89,
          "y": 338
        },
        {
          "x": 2.07,
          "y": 374
        },
        {
          "x": 2.19,
          "y": 398
        },
        {
          "x": 2.38,
          "y": 432
        },
        {
          "x": 2.5,
          "y": 455
        },
        {
          "x": 2.68,
          "y": 488
        },
        {
          "x": 2.8,
          "y": 509
        },
        {
          "x": 2.92,
          "y": 530
        },
        {
          "x": 3.1,
          "y": 560
        },
        {
          "x": 3.23,
          "y": 580
        },
        {
          "x": 3.41,
          "y": 609
        },
        {
          "x": 3.53,
          "y": 627
        },
        {
          "x": 3.65,
          "y": 645
        },
        {
          "x": 3.83,
          "y": 671
        },
        {
          "x": 3.95,
          "y": 688
        },
        {
          "x": 4.14,
          "y": 713
        },
        {
          "x": 4.26,
          "y": 729
        },
        {
          "x": 4.44,
          "y": 751
        },
        {
          "x": 4.56,
          "y": 766
        },
        {
          "x": 4.68,
          "y": 780
        },
        {
          "x": 4.86,
          "y": 801
        },
        {
          "x": 4.99,
          "y": 814
        },
        {
          "x": 5.17,
          "y": 833
        },
        {
          "x": 5.29,
          "y": 845
        },
        {
          "x": 5.41,
          "y": 857
        },
        {
          "x": 5.59,
          "y": 874
        },
        {
          "x": 5.71,
          "y": 885
        },
        {
          "x": 5.9,
          "y": 901
        },
        {
          "x": 6.02,
          "y": 911
        },
        {
          "x": 6.2,
          "y": 925
        },
        {
          "x": 6.32,
          "y": 934
        },
        {
          "x": 6.44,
          "y": 943
        },
        {
          "x": 6.63,
          "y": 956
        },
        {
          "x": 6.75,
          "y": 964
        },
        {
          "x": 6.93,
          "y": 976
        },
        {
          "x": 7.05,
          "y": 983
        }
      ],
      "efficiency": 166.1,
      "bestEfficiency": 182.1,
      "peak": 983,
      "sweetSpotPower": 2.7
    },
    {
      "brand": "联发科",
      "model": "天玑 9000",
      "points": [
        {
          "x": 1.02,
          "y": 171
        },
        {
          "x": 1.11,
          "y": 186
        },
        {
          "x": 1.24,
          "y": 208
        },
        {
          "x": 1.33,
          "y": 223
        },
        {
          "x": 1.46,
          "y": 245
        },
        {
          "x": 1.55,
          "y": 259
        },
        {
          "x": 1.64,
          "y": 274
        },
        {
          "x": 1.77,
          "y": 295
        },
        {
          "x": 1.86,
          "y": 310
        },
        {
          "x": 1.99,
          "y": 331
        },
        {
          "x": 2.08,
          "y": 345
        },
        {
          "x": 2.21,
          "y": 367
        },
        {
          "x": 2.3,
          "y": 381
        },
        {
          "x": 2.39,
          "y": 395
        },
        {
          "x": 2.52,
          "y": 415
        },
        {
          "x": 2.61,
          "y": 429
        },
        {
          "x": 2.75,
          "y": 449
        },
        {
          "x": 2.83,
          "y": 463
        },
        {
          "x": 2.92,
          "y": 476
        },
        {
          "x": 3.06,
          "y": 496
        },
        {
          "x": 3.14,
          "y": 509
        },
        {
          "x": 3.28,
          "y": 528
        },
        {
          "x": 3.36,
          "y": 540
        },
        {
          "x": 3.5,
          "y": 559
        },
        {
          "x": 3.59,
          "y": 571
        },
        {
          "x": 3.67,
          "y": 583
        },
        {
          "x": 3.81,
          "y": 601
        },
        {
          "x": 3.9,
          "y": 613
        },
        {
          "x": 4.03,
          "y": 630
        },
        {
          "x": 4.12,
          "y": 642
        },
        {
          "x": 4.21,
          "y": 653
        },
        {
          "x": 4.34,
          "y": 669
        },
        {
          "x": 4.43,
          "y": 680
        },
        {
          "x": 4.56,
          "y": 696
        },
        {
          "x": 4.65,
          "y": 706
        },
        {
          "x": 4.78,
          "y": 721
        },
        {
          "x": 4.87,
          "y": 731
        },
        {
          "x": 4.96,
          "y": 741
        },
        {
          "x": 5.09,
          "y": 755
        },
        {
          "x": 5.18,
          "y": 764
        },
        {
          "x": 5.31,
          "y": 778
        },
        {
          "x": 5.4,
          "y": 787
        }
      ],
      "efficiency": 159.8,
      "bestEfficiency": 167.8,
      "peak": 787,
      "sweetSpotPower": 1.5
    },
    {
      "brand": "联发科",
      "model": "天玑 8200",
      "points": [
        {
          "x": 0.95,
          "y": 137
        },
        {
          "x": 1.02,
          "y": 151
        },
        {
          "x": 1.14,
          "y": 172
        },
        {
          "x": 1.21,
          "y": 185
        },
        {
          "x": 1.32,
          "y": 205
        },
        {
          "x": 1.4,
          "y": 218
        },
        {
          "x": 1.47,
          "y": 231
        },
        {
          "x": 1.58,
          "y": 250
        },
        {
          "x": 1.66,
          "y": 262
        },
        {
          "x": 1.77,
          "y": 280
        },
        {
          "x": 1.84,
          "y": 292
        },
        {
          "x": 1.95,
          "y": 309
        },
        {
          "x": 2.03,
          "y": 320
        },
        {
          "x": 2.1,
          "y": 331
        },
        {
          "x": 2.21,
          "y": 346
        },
        {
          "x": 2.29,
          "y": 357
        },
        {
          "x": 2.4,
          "y": 372
        },
        {
          "x": 2.47,
          "y": 382
        },
        {
          "x": 2.55,
          "y": 392
        },
        {
          "x": 2.66,
          "y": 406
        },
        {
          "x": 2.73,
          "y": 415
        },
        {
          "x": 2.85,
          "y": 429
        },
        {
          "x": 2.92,
          "y": 437
        },
        {
          "x": 3.03,
          "y": 450
        },
        {
          "x": 3.11,
          "y": 459
        },
        {
          "x": 3.18,
          "y": 467
        },
        {
          "x": 3.29,
          "y": 479
        },
        {
          "x": 3.37,
          "y": 487
        },
        {
          "x": 3.48,
          "y": 498
        },
        {
          "x": 3.55,
          "y": 506
        },
        {
          "x": 3.63,
          "y": 513
        },
        {
          "x": 3.74,
          "y": 524
        },
        {
          "x": 3.81,
          "y": 531
        },
        {
          "x": 3.92,
          "y": 541
        },
        {
          "x": 4,
          "y": 548
        },
        {
          "x": 4.11,
          "y": 558
        },
        {
          "x": 4.18,
          "y": 564
        },
        {
          "x": 4.26,
          "y": 570
        },
        {
          "x": 4.37,
          "y": 579
        },
        {
          "x": 4.44,
          "y": 585
        },
        {
          "x": 4.56,
          "y": 594
        },
        {
          "x": 4.63,
          "y": 600
        }
      ],
      "efficiency": 147.5,
      "bestEfficiency": 158.7,
      "peak": 600,
      "sweetSpotPower": 1.8
    },
    {
      "brand": "高通",
      "model": "骁龙 8 Gen1",
      "points": [
        {
          "x": 1.48,
          "y": 249
        },
        {
          "x": 1.59,
          "y": 268
        },
        {
          "x": 1.76,
          "y": 296
        },
        {
          "x": 1.87,
          "y": 315
        },
        {
          "x": 2.04,
          "y": 341
        },
        {
          "x": 2.15,
          "y": 359
        },
        {
          "x": 2.26,
          "y": 376
        },
        {
          "x": 2.43,
          "y": 400
        },
        {
          "x": 2.55,
          "y": 417
        },
        {
          "x": 2.71,
          "y": 440
        },
        {
          "x": 2.83,
          "y": 455
        },
        {
          "x": 2.99,
          "y": 477
        },
        {
          "x": 3.11,
          "y": 492
        },
        {
          "x": 3.22,
          "y": 505
        },
        {
          "x": 3.39,
          "y": 526
        },
        {
          "x": 3.5,
          "y": 539
        },
        {
          "x": 3.67,
          "y": 558
        },
        {
          "x": 3.78,
          "y": 570
        },
        {
          "x": 3.89,
          "y": 582
        },
        {
          "x": 4.06,
          "y": 600
        },
        {
          "x": 4.17,
          "y": 611
        },
        {
          "x": 4.34,
          "y": 627
        },
        {
          "x": 4.45,
          "y": 638
        },
        {
          "x": 4.62,
          "y": 653
        },
        {
          "x": 4.73,
          "y": 663
        },
        {
          "x": 4.84,
          "y": 672
        },
        {
          "x": 5.01,
          "y": 686
        },
        {
          "x": 5.12,
          "y": 695
        },
        {
          "x": 5.29,
          "y": 708
        },
        {
          "x": 5.4,
          "y": 716
        },
        {
          "x": 5.52,
          "y": 724
        },
        {
          "x": 5.68,
          "y": 736
        },
        {
          "x": 5.8,
          "y": 743
        },
        {
          "x": 5.96,
          "y": 754
        },
        {
          "x": 6.08,
          "y": 761
        },
        {
          "x": 6.25,
          "y": 771
        },
        {
          "x": 6.36,
          "y": 777
        },
        {
          "x": 6.47,
          "y": 784
        },
        {
          "x": 6.64,
          "y": 793
        },
        {
          "x": 6.75,
          "y": 799
        },
        {
          "x": 6.92,
          "y": 807
        },
        {
          "x": 7.03,
          "y": 812
        }
      ],
      "efficiency": 144.8,
      "bestEfficiency": 168.6,
      "peak": 812,
      "sweetSpotPower": 1.6
    },
    {
      "brand": "华为",
      "model": "麒麟 9020",
      "points": [
        {
          "x": 1,
          "y": 179
        },
        {
          "x": 5.4,
          "y": 551
        }
      ],
      "efficiency": 140.5,
      "bestEfficiency": 179,
      "peak": 551,
      "sweetSpotPower": 1
    },
    {
      "brand": "联发科",
      "model": "天玑 1200(8050)",
      "points": [
        {
          "x": 1.43,
          "y": 192
        },
        {
          "x": 1.48,
          "y": 200
        },
        {
          "x": 1.56,
          "y": 212
        },
        {
          "x": 1.62,
          "y": 220
        },
        {
          "x": 1.7,
          "y": 232
        },
        {
          "x": 1.75,
          "y": 240
        },
        {
          "x": 1.8,
          "y": 248
        },
        {
          "x": 1.88,
          "y": 260
        },
        {
          "x": 1.94,
          "y": 268
        },
        {
          "x": 2.02,
          "y": 279
        },
        {
          "x": 2.07,
          "y": 286
        },
        {
          "x": 2.15,
          "y": 297
        },
        {
          "x": 2.2,
          "y": 304
        },
        {
          "x": 2.26,
          "y": 311
        },
        {
          "x": 2.34,
          "y": 322
        },
        {
          "x": 2.39,
          "y": 328
        },
        {
          "x": 2.47,
          "y": 338
        },
        {
          "x": 2.52,
          "y": 344
        },
        {
          "x": 2.58,
          "y": 350
        },
        {
          "x": 2.66,
          "y": 359
        },
        {
          "x": 2.71,
          "y": 364
        },
        {
          "x": 2.79,
          "y": 372
        },
        {
          "x": 2.84,
          "y": 378
        },
        {
          "x": 2.92,
          "y": 385
        },
        {
          "x": 2.98,
          "y": 390
        },
        {
          "x": 3.03,
          "y": 394
        },
        {
          "x": 3.11,
          "y": 401
        },
        {
          "x": 3.16,
          "y": 405
        },
        {
          "x": 3.24,
          "y": 411
        },
        {
          "x": 3.3,
          "y": 415
        },
        {
          "x": 3.35,
          "y": 419
        },
        {
          "x": 3.43,
          "y": 424
        },
        {
          "x": 3.48,
          "y": 427
        },
        {
          "x": 3.56,
          "y": 432
        },
        {
          "x": 3.62,
          "y": 435
        },
        {
          "x": 3.7,
          "y": 439
        },
        {
          "x": 3.75,
          "y": 442
        },
        {
          "x": 3.8,
          "y": 444
        },
        {
          "x": 3.88,
          "y": 448
        },
        {
          "x": 3.94,
          "y": 450
        },
        {
          "x": 4.02,
          "y": 453
        },
        {
          "x": 4.07,
          "y": 455
        }
      ],
      "efficiency": 130,
      "bestEfficiency": 138.3,
      "peak": 455,
      "sweetSpotPower": 1.9
    },
    {
      "brand": "高通",
      "model": "骁龙 888",
      "points": [
        {
          "x": 1.42,
          "y": 219
        },
        {
          "x": 1.5,
          "y": 231
        },
        {
          "x": 1.63,
          "y": 249
        },
        {
          "x": 1.71,
          "y": 260
        },
        {
          "x": 1.84,
          "y": 276
        },
        {
          "x": 1.92,
          "y": 286
        },
        {
          "x": 2,
          "y": 296
        },
        {
          "x": 2.13,
          "y": 311
        },
        {
          "x": 2.21,
          "y": 320
        },
        {
          "x": 2.34,
          "y": 333
        },
        {
          "x": 2.42,
          "y": 342
        },
        {
          "x": 2.55,
          "y": 354
        },
        {
          "x": 2.63,
          "y": 362
        },
        {
          "x": 2.71,
          "y": 369
        },
        {
          "x": 2.84,
          "y": 380
        },
        {
          "x": 2.92,
          "y": 387
        },
        {
          "x": 3.05,
          "y": 397
        },
        {
          "x": 3.13,
          "y": 404
        },
        {
          "x": 3.21,
          "y": 410
        },
        {
          "x": 3.34,
          "y": 419
        },
        {
          "x": 3.42,
          "y": 425
        },
        {
          "x": 3.55,
          "y": 433
        },
        {
          "x": 3.63,
          "y": 438
        },
        {
          "x": 3.76,
          "y": 446
        },
        {
          "x": 3.84,
          "y": 451
        },
        {
          "x": 3.92,
          "y": 455
        },
        {
          "x": 4.05,
          "y": 462
        },
        {
          "x": 4.13,
          "y": 467
        },
        {
          "x": 4.26,
          "y": 473
        },
        {
          "x": 4.34,
          "y": 477
        },
        {
          "x": 4.42,
          "y": 481
        },
        {
          "x": 4.55,
          "y": 486
        },
        {
          "x": 4.63,
          "y": 490
        },
        {
          "x": 4.76,
          "y": 495
        },
        {
          "x": 4.84,
          "y": 498
        },
        {
          "x": 4.97,
          "y": 503
        },
        {
          "x": 5.05,
          "y": 506
        },
        {
          "x": 5.13,
          "y": 509
        },
        {
          "x": 5.26,
          "y": 513
        },
        {
          "x": 5.34,
          "y": 516
        },
        {
          "x": 5.47,
          "y": 520
        },
        {
          "x": 5.55,
          "y": 523
        }
      ],
      "efficiency": 123.9,
      "bestEfficiency": 154.2,
      "peak": 523,
      "sweetSpotPower": 1.4
    },
    {
      "brand": "高通",
      "model": "骁龙 780G",
      "points": [
        {
          "x": 1.63,
          "y": 179
        },
        {
          "x": 1.65,
          "y": 182
        },
        {
          "x": 1.69,
          "y": 186
        },
        {
          "x": 1.71,
          "y": 189
        },
        {
          "x": 1.75,
          "y": 193
        },
        {
          "x": 1.77,
          "y": 196
        },
        {
          "x": 1.8,
          "y": 199
        },
        {
          "x": 1.83,
          "y": 204
        },
        {
          "x": 1.86,
          "y": 207
        },
        {
          "x": 1.89,
          "y": 211
        },
        {
          "x": 1.92,
          "y": 214
        },
        {
          "x": 1.95,
          "y": 218
        },
        {
          "x": 1.98,
          "y": 221
        },
        {
          "x": 2,
          "y": 223
        },
        {
          "x": 2.04,
          "y": 227
        },
        {
          "x": 2.06,
          "y": 230
        },
        {
          "x": 2.09,
          "y": 234
        },
        {
          "x": 2.12,
          "y": 237
        },
        {
          "x": 2.14,
          "y": 239
        },
        {
          "x": 2.18,
          "y": 243
        },
        {
          "x": 2.2,
          "y": 245
        },
        {
          "x": 2.24,
          "y": 249
        },
        {
          "x": 2.26,
          "y": 251
        },
        {
          "x": 2.3,
          "y": 255
        },
        {
          "x": 2.32,
          "y": 257
        },
        {
          "x": 2.35,
          "y": 259
        },
        {
          "x": 2.38,
          "y": 262
        },
        {
          "x": 2.4,
          "y": 264
        },
        {
          "x": 2.44,
          "y": 267
        },
        {
          "x": 2.46,
          "y": 269
        },
        {
          "x": 2.49,
          "y": 271
        },
        {
          "x": 2.52,
          "y": 274
        },
        {
          "x": 2.55,
          "y": 275
        },
        {
          "x": 2.58,
          "y": 278
        },
        {
          "x": 2.61,
          "y": 280
        },
        {
          "x": 2.64,
          "y": 282
        },
        {
          "x": 2.67,
          "y": 284
        },
        {
          "x": 2.69,
          "y": 285
        },
        {
          "x": 2.73,
          "y": 287
        },
        {
          "x": 2.75,
          "y": 289
        },
        {
          "x": 2.79,
          "y": 291
        },
        {
          "x": 2.81,
          "y": 292
        }
      ],
      "efficiency": 109.6,
      "bestEfficiency": 112,
      "peak": 292,
      "sweetSpotPower": 2.1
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
          "x": 52.4,
          "y": 9801
        },
        {
          "x": 56.2,
          "y": 10836
        },
        {
          "x": 58.7,
          "y": 11511
        },
        {
          "x": 62.4,
          "y": 12568
        },
        {
          "x": 64.9,
          "y": 13275
        },
        {
          "x": 68.7,
          "y": 14266
        },
        {
          "x": 71.2,
          "y": 14911
        },
        {
          "x": 74.9,
          "y": 15845
        },
        {
          "x": 77.4,
          "y": 16403
        },
        {
          "x": 79.9,
          "y": 16888
        },
        {
          "x": 83.7,
          "y": 17387
        },
        {
          "x": 86.2,
          "y": 17748
        },
        {
          "x": 89.9,
          "y": 18347
        },
        {
          "x": 92.4,
          "y": 18647
        },
        {
          "x": 96.2,
          "y": 19052
        },
        {
          "x": 98.7,
          "y": 19321
        },
        {
          "x": 101.2,
          "y": 19577
        },
        {
          "x": 104.9,
          "y": 19938
        },
        {
          "x": 107.4,
          "y": 20166
        },
        {
          "x": 111.2,
          "y": 20496
        },
        {
          "x": 113.7,
          "y": 20710
        },
        {
          "x": 117.4,
          "y": 21014
        },
        {
          "x": 119.9,
          "y": 21209
        },
        {
          "x": 123.7,
          "y": 21502
        },
        {
          "x": 126.2,
          "y": 21669
        },
        {
          "x": 128.7,
          "y": 21807
        },
        {
          "x": 132.4,
          "y": 22160
        },
        {
          "x": 134.9,
          "y": 22434
        },
        {
          "x": 138.7,
          "y": 22732
        },
        {
          "x": 141.2,
          "y": 22954
        },
        {
          "x": 144.9,
          "y": 23318
        },
        {
          "x": 147.4,
          "y": 23498
        },
        {
          "x": 149.9,
          "y": 23645
        },
        {
          "x": 153.7,
          "y": 23806
        },
        {
          "x": 156.2,
          "y": 23942
        },
        {
          "x": 159.9,
          "y": 24208
        },
        {
          "x": 162.4,
          "y": 24425
        },
        {
          "x": 166.2,
          "y": 24714
        },
        {
          "x": 168.7,
          "y": 24843
        },
        {
          "x": 172.4,
          "y": 25072
        },
        {
          "x": 174.9,
          "y": 25237
        }
      ],
      "efficiency": 180.3,
      "bestEfficiency": 211.9,
      "peak": 25237,
      "sweetSpotPower": 77.4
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
          "x": 41.3,
          "y": 8997
        },
        {
          "x": 43.8,
          "y": 9403
        },
        {
          "x": 45,
          "y": 9586
        },
        {
          "x": 47.5,
          "y": 9896
        },
        {
          "x": 48.8,
          "y": 10035
        },
        {
          "x": 51.2,
          "y": 10301
        },
        {
          "x": 52.5,
          "y": 10423
        },
        {
          "x": 55,
          "y": 10680
        },
        {
          "x": 56.2,
          "y": 10832
        },
        {
          "x": 58.7,
          "y": 11156
        },
        {
          "x": 60,
          "y": 11300
        },
        {
          "x": 62.5,
          "y": 11516
        },
        {
          "x": 63.7,
          "y": 11612
        },
        {
          "x": 65,
          "y": 11715
        },
        {
          "x": 67.5,
          "y": 11947
        },
        {
          "x": 68.7,
          "y": 12069
        },
        {
          "x": 71.2,
          "y": 12327
        },
        {
          "x": 72.5,
          "y": 12465
        },
        {
          "x": 74.9,
          "y": 12734
        },
        {
          "x": 76.2,
          "y": 12858
        },
        {
          "x": 78.7,
          "y": 13093
        },
        {
          "x": 79.9,
          "y": 13198
        },
        {
          "x": 82.4,
          "y": 13369
        },
        {
          "x": 83.7,
          "y": 13444
        },
        {
          "x": 86.2,
          "y": 13594
        },
        {
          "x": 87.4,
          "y": 13669
        },
        {
          "x": 89.9,
          "y": 13804
        },
        {
          "x": 91.2,
          "y": 13862
        },
        {
          "x": 92.4,
          "y": 13913
        },
        {
          "x": 94.9,
          "y": 14006
        },
        {
          "x": 96.1,
          "y": 14050
        },
        {
          "x": 98.6,
          "y": 14131
        },
        {
          "x": 99.9,
          "y": 14170
        },
        {
          "x": 102.4,
          "y": 14244
        },
        {
          "x": 103.6,
          "y": 14282
        },
        {
          "x": 106.1,
          "y": 14374
        },
        {
          "x": 107.4,
          "y": 14428
        },
        {
          "x": 109.9,
          "y": 14533
        },
        {
          "x": 111.1,
          "y": 14576
        },
        {
          "x": 113.6,
          "y": 14653
        },
        {
          "x": 114.9,
          "y": 14692
        }
      ],
      "efficiency": 169,
      "bestEfficiency": 219.9,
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
          "x": 52.4,
          "y": 9711
        },
        {
          "x": 56.2,
          "y": 10795
        },
        {
          "x": 58.7,
          "y": 11501
        },
        {
          "x": 62.4,
          "y": 12495
        },
        {
          "x": 64.9,
          "y": 13114
        },
        {
          "x": 68.7,
          "y": 13995
        },
        {
          "x": 71.2,
          "y": 14432
        },
        {
          "x": 74.9,
          "y": 14875
        },
        {
          "x": 77.4,
          "y": 15211
        },
        {
          "x": 79.9,
          "y": 15539
        },
        {
          "x": 83.7,
          "y": 15994
        },
        {
          "x": 86.2,
          "y": 16236
        },
        {
          "x": 89.9,
          "y": 16524
        },
        {
          "x": 92.4,
          "y": 16768
        },
        {
          "x": 96.2,
          "y": 17118
        },
        {
          "x": 98.7,
          "y": 17313
        },
        {
          "x": 101.2,
          "y": 17515
        },
        {
          "x": 104.9,
          "y": 17823
        },
        {
          "x": 107.4,
          "y": 18006
        },
        {
          "x": 111.2,
          "y": 18275
        },
        {
          "x": 113.7,
          "y": 18456
        },
        {
          "x": 117.4,
          "y": 18720
        },
        {
          "x": 119.9,
          "y": 18902
        },
        {
          "x": 123.7,
          "y": 19238
        },
        {
          "x": 126.2,
          "y": 19390
        },
        {
          "x": 128.7,
          "y": 19466
        },
        {
          "x": 132.4,
          "y": 19691
        },
        {
          "x": 134.9,
          "y": 19890
        },
        {
          "x": 138.7,
          "y": 20200
        },
        {
          "x": 141.2,
          "y": 20394
        },
        {
          "x": 144.9,
          "y": 20681
        },
        {
          "x": 147.4,
          "y": 20988
        },
        {
          "x": 149.9,
          "y": 21301
        },
        {
          "x": 153.7,
          "y": 21631
        },
        {
          "x": 156.2,
          "y": 21819
        },
        {
          "x": 159.9,
          "y": 22066
        },
        {
          "x": 162.4,
          "y": 22205
        },
        {
          "x": 166.2,
          "y": 22432
        },
        {
          "x": 168.7,
          "y": 22619
        },
        {
          "x": 172.4,
          "y": 22800
        },
        {
          "x": 174.9,
          "y": 22883
        }
      ],
      "efficiency": 165.8,
      "bestEfficiency": 203.7,
      "peak": 22883,
      "sweetSpotPower": 68.7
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
          "x": 42.5,
          "y": 7838
        },
        {
          "x": 45,
          "y": 8510
        },
        {
          "x": 47.5,
          "y": 9160
        },
        {
          "x": 50,
          "y": 9790
        },
        {
          "x": 52.5,
          "y": 10406
        },
        {
          "x": 55,
          "y": 10982
        },
        {
          "x": 57.5,
          "y": 11501
        },
        {
          "x": 60,
          "y": 11945
        },
        {
          "x": 62.5,
          "y": 12262
        },
        {
          "x": 65,
          "y": 12527
        },
        {
          "x": 66.2,
          "y": 12669
        },
        {
          "x": 68.7,
          "y": 12945
        },
        {
          "x": 71.2,
          "y": 13200
        },
        {
          "x": 73.7,
          "y": 13433
        },
        {
          "x": 76.2,
          "y": 13636
        },
        {
          "x": 78.7,
          "y": 13810
        },
        {
          "x": 81.2,
          "y": 14005
        },
        {
          "x": 83.7,
          "y": 14220
        },
        {
          "x": 86.2,
          "y": 14433
        },
        {
          "x": 88.7,
          "y": 14645
        },
        {
          "x": 91.2,
          "y": 14856
        },
        {
          "x": 93.7,
          "y": 15066
        },
        {
          "x": 96.2,
          "y": 15314
        },
        {
          "x": 98.7,
          "y": 15601
        },
        {
          "x": 101.2,
          "y": 15819
        },
        {
          "x": 103.7,
          "y": 15966
        },
        {
          "x": 106.2,
          "y": 16128
        },
        {
          "x": 108.7,
          "y": 16306
        },
        {
          "x": 111.2,
          "y": 16485
        },
        {
          "x": 113.7,
          "y": 16666
        },
        {
          "x": 114.9,
          "y": 16751
        },
        {
          "x": 117.4,
          "y": 16902
        },
        {
          "x": 119.9,
          "y": 17050
        },
        {
          "x": 122.4,
          "y": 17218
        },
        {
          "x": 124.9,
          "y": 17374
        },
        {
          "x": 127.4,
          "y": 17484
        },
        {
          "x": 129.9,
          "y": 17578
        },
        {
          "x": 132.4,
          "y": 17677
        },
        {
          "x": 134.9,
          "y": 17782
        },
        {
          "x": 137.4,
          "y": 17903
        },
        {
          "x": 139.9,
          "y": 18030
        }
      ],
      "efficiency": 165.7,
      "bestEfficiency": 200,
      "peak": 18030,
      "sweetSpotPower": 57.5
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
      "bestEfficiency": 200.3,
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
          "x": 41.3,
          "y": 8073
        },
        {
          "x": 43.8,
          "y": 8351
        },
        {
          "x": 45,
          "y": 8482
        },
        {
          "x": 47.5,
          "y": 8717
        },
        {
          "x": 48.8,
          "y": 8830
        },
        {
          "x": 51.2,
          "y": 9071
        },
        {
          "x": 52.5,
          "y": 9197
        },
        {
          "x": 55,
          "y": 9464
        },
        {
          "x": 56.2,
          "y": 9611
        },
        {
          "x": 58.7,
          "y": 9920
        },
        {
          "x": 60,
          "y": 10065
        },
        {
          "x": 62.5,
          "y": 10328
        },
        {
          "x": 63.7,
          "y": 10448
        },
        {
          "x": 65,
          "y": 10558
        },
        {
          "x": 67.5,
          "y": 10738
        },
        {
          "x": 68.7,
          "y": 10816
        },
        {
          "x": 71.2,
          "y": 10965
        },
        {
          "x": 72.5,
          "y": 11036
        },
        {
          "x": 74.9,
          "y": 11166
        },
        {
          "x": 76.2,
          "y": 11226
        },
        {
          "x": 78.7,
          "y": 11338
        },
        {
          "x": 79.9,
          "y": 11396
        },
        {
          "x": 82.4,
          "y": 11529
        },
        {
          "x": 83.7,
          "y": 11595
        },
        {
          "x": 86.2,
          "y": 11696
        },
        {
          "x": 87.4,
          "y": 11732
        },
        {
          "x": 89.9,
          "y": 11803
        },
        {
          "x": 91.2,
          "y": 11847
        },
        {
          "x": 92.4,
          "y": 11895
        },
        {
          "x": 94.9,
          "y": 11984
        },
        {
          "x": 96.1,
          "y": 12019
        },
        {
          "x": 98.6,
          "y": 12079
        },
        {
          "x": 99.9,
          "y": 12110
        },
        {
          "x": 102.4,
          "y": 12177
        },
        {
          "x": 103.6,
          "y": 12210
        },
        {
          "x": 106.1,
          "y": 12273
        },
        {
          "x": 107.4,
          "y": 12302
        },
        {
          "x": 109.9,
          "y": 12360
        },
        {
          "x": 111.1,
          "y": 12390
        },
        {
          "x": 113.6,
          "y": 12450
        },
        {
          "x": 114.9,
          "y": 12480
        }
      ],
      "efficiency": 147.9,
      "bestEfficiency": 198.4,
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
      "bestEfficiency": 187.5,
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
      "bestEfficiency": 198.6,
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
      "bestEfficiency": 180.5,
      "peak": 10535,
      "sweetSpotPower": 35
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 5050 Laptop",
      "points": [
        {
          "x": 35,
          "y": 6501
        },
        {
          "x": 37.5,
          "y": 6772
        },
        {
          "x": 38.7,
          "y": 6907
        },
        {
          "x": 41.2,
          "y": 7168
        },
        {
          "x": 42.5,
          "y": 7294
        },
        {
          "x": 45,
          "y": 7549
        },
        {
          "x": 46.2,
          "y": 7685
        },
        {
          "x": 48.7,
          "y": 7963
        },
        {
          "x": 50,
          "y": 8091
        },
        {
          "x": 52.5,
          "y": 8319
        },
        {
          "x": 55,
          "y": 8516
        },
        {
          "x": 56.2,
          "y": 8599
        },
        {
          "x": 58.7,
          "y": 8741
        },
        {
          "x": 59.9,
          "y": 8811
        },
        {
          "x": 62.4,
          "y": 8954
        },
        {
          "x": 63.7,
          "y": 9023
        },
        {
          "x": 66.2,
          "y": 9145
        },
        {
          "x": 68.7,
          "y": 9249
        },
        {
          "x": 69.9,
          "y": 9298
        },
        {
          "x": 72.4,
          "y": 9381
        },
        {
          "x": 73.7,
          "y": 9426
        },
        {
          "x": 76.2,
          "y": 9574
        },
        {
          "x": 77.4,
          "y": 9681
        },
        {
          "x": 79.9,
          "y": 9872
        },
        {
          "x": 81.2,
          "y": 9931
        },
        {
          "x": 83.7,
          "y": 10006
        },
        {
          "x": 86.2,
          "y": 10075
        },
        {
          "x": 87.4,
          "y": 10110
        },
        {
          "x": 89.9,
          "y": 10157
        },
        {
          "x": 91.1,
          "y": 10160
        },
        {
          "x": 93.6,
          "y": 10138
        },
        {
          "x": 94.9,
          "y": 10135
        },
        {
          "x": 97.4,
          "y": 10171
        },
        {
          "x": 99.9,
          "y": 10208
        },
        {
          "x": 101.1,
          "y": 10210
        },
        {
          "x": 103.6,
          "y": 10199
        },
        {
          "x": 104.9,
          "y": 10198
        },
        {
          "x": 107.4,
          "y": 10212
        },
        {
          "x": 108.6,
          "y": 10221
        },
        {
          "x": 111.1,
          "y": 10225
        },
        {
          "x": 112.4,
          "y": 10221
        },
        {
          "x": 114.9,
          "y": 10212
        }
      ],
      "efficiency": 131.3,
      "bestEfficiency": 185.7,
      "peak": 10225,
      "sweetSpotPower": 35
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 4050 Laptop",
      "points": [
        {
          "x": 35,
          "y": 5723
        },
        {
          "x": 44.9,
          "y": 6680
        },
        {
          "x": 49.9,
          "y": 7131
        },
        {
          "x": 55,
          "y": 7417
        },
        {
          "x": 60,
          "y": 7663
        },
        {
          "x": 65,
          "y": 7909
        },
        {
          "x": 74.9,
          "y": 8298
        },
        {
          "x": 85,
          "y": 8564
        },
        {
          "x": 94.9,
          "y": 8754
        }
      ],
      "efficiency": 127,
      "bestEfficiency": 163.5,
      "peak": 8754,
      "sweetSpotPower": 35
    },
    {
      "brand": "AMD",
      "model": "RX 6600S",
      "points": [
        {
          "x": 79.9,
          "y": 7774
        }
      ],
      "efficiency": 97.3,
      "bestEfficiency": 97.3,
      "peak": 7774,
      "sweetSpotPower": 79.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 Laptop",
      "points": [
        {
          "x": 80,
          "y": 8979
        },
        {
          "x": 85,
          "y": 9404
        },
        {
          "x": 90,
          "y": 9731
        },
        {
          "x": 94.9,
          "y": 10100
        },
        {
          "x": 99.9,
          "y": 10325
        },
        {
          "x": 105,
          "y": 10509
        },
        {
          "x": 114.9,
          "y": 10939
        },
        {
          "x": 119.9,
          "y": 11124
        },
        {
          "x": 124.9,
          "y": 11390
        },
        {
          "x": 130,
          "y": 11554
        },
        {
          "x": 139.9,
          "y": 11820
        },
        {
          "x": 149.9,
          "y": 12127
        },
        {
          "x": 155,
          "y": 12194
        }
      ],
      "efficiency": 96.4,
      "bestEfficiency": 112.2,
      "peak": 12194,
      "sweetSpotPower": 80
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070 Ti Laptop",
      "points": [
        {
          "x": 80,
          "y": 8549
        },
        {
          "x": 85,
          "y": 9056
        },
        {
          "x": 90,
          "y": 9363
        },
        {
          "x": 94.9,
          "y": 9690
        },
        {
          "x": 99.9,
          "y": 9977
        },
        {
          "x": 105,
          "y": 10223
        },
        {
          "x": 114.9,
          "y": 10653
        },
        {
          "x": 119.9,
          "y": 10857
        },
        {
          "x": 130,
          "y": 11226
        },
        {
          "x": 139.9,
          "y": 11574
        },
        {
          "x": 149.9,
          "y": 11846
        }
      ],
      "efficiency": 95.3,
      "bestEfficiency": 106.9,
      "peak": 11846,
      "sweetSpotPower": 80
    },
    {
      "brand": "AMD",
      "model": "RX 6800S",
      "points": [
        {
          "x": 90,
          "y": 8754
        },
        {
          "x": 92.5,
          "y": 8892
        },
        {
          "x": 95,
          "y": 9030
        },
        {
          "x": 97.5,
          "y": 9168
        },
        {
          "x": 99.9,
          "y": 9307
        }
      ],
      "efficiency": 95.1,
      "bestEfficiency": 97.3,
      "peak": 9307,
      "sweetSpotPower": 90
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3080 Ti Laptop",
      "points": [
        {
          "x": 90,
          "y": 9368
        },
        {
          "x": 94.9,
          "y": 10100
        },
        {
          "x": 99.9,
          "y": 10468
        },
        {
          "x": 105,
          "y": 10796
        },
        {
          "x": 114.9,
          "y": 11226
        },
        {
          "x": 119.9,
          "y": 11328
        },
        {
          "x": 124.9,
          "y": 11758
        },
        {
          "x": 130,
          "y": 12045
        },
        {
          "x": 139.9,
          "y": 12373
        },
        {
          "x": 149.9,
          "y": 12803
        },
        {
          "x": 164.9,
          "y": 13294
        },
        {
          "x": 174.9,
          "y": 13545
        }
      ],
      "efficiency": 94.1,
      "bestEfficiency": 106.4,
      "peak": 13545,
      "sweetSpotPower": 94.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3070 Laptop",
      "points": [
        {
          "x": 80,
          "y": 8651
        },
        {
          "x": 90,
          "y": 9240
        },
        {
          "x": 99.9,
          "y": 9752
        },
        {
          "x": 114.9,
          "y": 10346
        },
        {
          "x": 119.9,
          "y": 10591
        },
        {
          "x": 130,
          "y": 10878
        },
        {
          "x": 139.9,
          "y": 11124
        },
        {
          "x": 149.9,
          "y": 11354
        }
      ],
      "efficiency": 90.7,
      "bestEfficiency": 108.1,
      "peak": 11354,
      "sweetSpotPower": 80
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Max-Q Laptop",
      "points": [
        {
          "x": 80,
          "y": 7218
        },
        {
          "x": 90,
          "y": 8113
        },
        {
          "x": 99.9,
          "y": 8713
        }
      ],
      "efficiency": 89.2,
      "bestEfficiency": 90.2,
      "peak": 8713,
      "sweetSpotPower": 80
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3060 Laptop",
      "points": [
        {
          "x": 60,
          "y": 6030
        },
        {
          "x": 65,
          "y": 6414
        },
        {
          "x": 69.9,
          "y": 6741
        },
        {
          "x": 74.9,
          "y": 6987
        },
        {
          "x": 80,
          "y": 7192
        },
        {
          "x": 85,
          "y": 7581
        },
        {
          "x": 90,
          "y": 7806
        },
        {
          "x": 94.9,
          "y": 7991
        },
        {
          "x": 99.9,
          "y": 8175
        },
        {
          "x": 105,
          "y": 8298
        },
        {
          "x": 110,
          "y": 8400
        },
        {
          "x": 114.9,
          "y": 8523
        },
        {
          "x": 119.9,
          "y": 8625
        },
        {
          "x": 124.9,
          "y": 8769
        },
        {
          "x": 130,
          "y": 8851
        },
        {
          "x": 139.9,
          "y": 9040
        }
      ],
      "efficiency": 82.8,
      "bestEfficiency": 100.5,
      "peak": 9040,
      "sweetSpotPower": 60
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2070 Super Laptop",
      "points": [
        {
          "x": 80,
          "y": 7157
        },
        {
          "x": 90,
          "y": 7540
        },
        {
          "x": 114.9,
          "y": 8037
        }
      ],
      "efficiency": 81.1,
      "bestEfficiency": 89.5,
      "peak": 8037,
      "sweetSpotPower": 80
    },
    {
      "brand": "AMD",
      "model": "RX 6650M",
      "points": [
        {
          "x": 99.9,
          "y": 8406
        },
        {
          "x": 104.9,
          "y": 8498
        },
        {
          "x": 109.9,
          "y": 8590
        },
        {
          "x": 114.9,
          "y": 8682
        },
        {
          "x": 119.9,
          "y": 8774
        }
      ],
      "efficiency": 78.4,
      "bestEfficiency": 84.1,
      "peak": 8774,
      "sweetSpotPower": 99.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3050 Laptop",
      "points": [
        {
          "x": 40,
          "y": 4044
        },
        {
          "x": 60,
          "y": 4776
        },
        {
          "x": 74.9,
          "y": 5083
        },
        {
          "x": 94.9,
          "y": 5375
        }
      ],
      "efficiency": 76.3,
      "bestEfficiency": 101.1,
      "peak": 5375,
      "sweetSpotPower": 40
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2070 Laptop",
      "points": [
        {
          "x": 80,
          "y": 6378
        },
        {
          "x": 90,
          "y": 6762
        },
        {
          "x": 114.9,
          "y": 7443
        }
      ],
      "efficiency": 73.2,
      "bestEfficiency": 79.7,
      "peak": 7443,
      "sweetSpotPower": 80
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2050 Laptop",
      "points": [
        {
          "x": 49.9,
          "y": 3839
        },
        {
          "x": 52.4,
          "y": 3875
        },
        {
          "x": 55,
          "y": 3911
        },
        {
          "x": 57.5,
          "y": 3947
        },
        {
          "x": 60,
          "y": 3983
        }
      ],
      "efficiency": 71.4,
      "bestEfficiency": 76.9,
      "peak": 3983,
      "sweetSpotPower": 49.9
    },
    {
      "brand": "AMD",
      "model": "RX 6850M XT",
      "points": [
        {
          "x": 174.7,
          "y": 12443
        }
      ],
      "efficiency": 71.2,
      "bestEfficiency": 71.2,
      "peak": 12443,
      "sweetSpotPower": 174.7
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1650 Laptop",
      "points": [
        {
          "x": 49.9,
          "y": 3474
        }
      ],
      "efficiency": 69.6,
      "bestEfficiency": 69.6,
      "peak": 3474,
      "sweetSpotPower": 49.9
    },
    {
      "brand": "AMD",
      "model": "RX 6600M",
      "points": [
        {
          "x": 119.9,
          "y": 8143
        }
      ],
      "efficiency": 67.9,
      "bestEfficiency": 67.9,
      "peak": 8143,
      "sweetSpotPower": 119.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 3050 Ti Laptop",
      "points": [
        {
          "x": 80,
          "y": 5805
        },
        {
          "x": 83.7,
          "y": 5851
        },
        {
          "x": 87.4,
          "y": 5897
        },
        {
          "x": 91.2,
          "y": 5943
        },
        {
          "x": 94.9,
          "y": 5989
        }
      ],
      "efficiency": 67.6,
      "bestEfficiency": 72.6,
      "peak": 5989,
      "sweetSpotPower": 80
    },
    {
      "brand": "AMD",
      "model": "RX 6800M",
      "points": [
        {
          "x": 173.8,
          "y": 11603
        }
      ],
      "efficiency": 66.8,
      "bestEfficiency": 66.8,
      "peak": 11603,
      "sweetSpotPower": 173.8
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2060 Laptop",
      "points": [
        {
          "x": 80,
          "y": 5764
        },
        {
          "x": 90,
          "y": 6168
        },
        {
          "x": 114.9,
          "y": 6727
        }
      ],
      "efficiency": 66.4,
      "bestEfficiency": 72,
      "peak": 6727,
      "sweetSpotPower": 80
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Laptop",
      "points": [
        {
          "x": 149.9,
          "y": 9737
        },
        {
          "x": 180,
          "y": 10898
        },
        {
          "x": 199.9,
          "y": 11047
        }
      ],
      "efficiency": 60.3,
      "bestEfficiency": 65,
      "peak": 11047,
      "sweetSpotPower": 149.9
    },
    {
      "brand": "NVIDIA",
      "model": "MX550",
      "points": [
        {
          "x": 49.9,
          "y": 2901
        }
      ],
      "efficiency": 58.1,
      "bestEfficiency": 58.1,
      "peak": 2901,
      "sweetSpotPower": 49.9
    },
    {
      "brand": "NVIDIA",
      "model": "RTX 2080 Super Laptop",
      "points": [
        {
          "x": 199.7,
          "y": 11235
        }
      ],
      "efficiency": 56.3,
      "bestEfficiency": 56.3,
      "peak": 11235,
      "sweetSpotPower": 199.7
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1060 Laptop",
      "points": [
        {
          "x": 77.9,
          "y": 3720
        }
      ],
      "efficiency": 47.8,
      "bestEfficiency": 47.8,
      "peak": 3720,
      "sweetSpotPower": 77.9
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1070 Laptop",
      "points": [
        {
          "x": 114.8,
          "y": 5460
        }
      ],
      "efficiency": 47.6,
      "bestEfficiency": 47.6,
      "peak": 5460,
      "sweetSpotPower": 114.8
    },
    {
      "brand": "NVIDIA",
      "model": "GTX 1080 Laptop",
      "points": [
        {
          "x": 199.8,
          "y": 7320
        }
      ],
      "efficiency": 36.6,
      "bestEfficiency": 36.6,
      "peak": 7320,
      "sweetSpotPower": 199.8
    }
  ]
} as const;
