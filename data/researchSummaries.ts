import { LocalizedText } from "../types";

export const researchSummaries: Record<string, LocalizedText> = {
  validation: {
    en: "Detects turbulence simulator discrepancy (p = 0.0028) missed by classic global tests (p = 0.165, 0.290) and pinpoints the exact Mach failure regimes.",
    zh: "检出经典全局检验漏检的湍流仿真偏差（p = 0.0028 vs. 0.165/0.290），并在六区域中精准锁定物理模型失效区间。",
  },
  calibration: {
    en: "Unifies L², Sobolev W¹, and RKHS calibration with valid UQ—revealing why visually identical cardiac ion-channel fits shift rate parameters by 41%.",
    zh: "统一 L²、Sobolev W¹ 与 RKHS 校准及不确定性量化，揭示肉眼重合的离子通道曲线背后高达 41% 的物理速率参数偏移。",
  },
  watermark: {
    en: "Formulates keyless statistical linkability testing for LLM watermarks, using matched reference calibration to separate key reuse from shared topics.",
    zh: "建立无密钥 LLM 水印可关联性统计检验，通过匹配参考集合与可交换性校准剥离同主题假阳性干扰。",
  },
  fourier: {
    en: "Proves continuous Fourier representatives and Hardy–Littlewood bounds under anisotropic matrix dilations. First-author paper (2024).",
    zh: "严格证明各向异性矩阵伸缩下广义 Hardy 空间分布的连续 Fourier 代表与不等式估计。一作已发表（2024）。",
  },
  campanato: {
    en: "Isolates multi-scale local oscillation via polynomial projection to establish Hardy–Campanato duality and Carleson characterizations. First-author paper (2023).",
    zh: "通过多尺度多项式去趋势刻画局部振荡，建立各向异性 Hardy–Campanato 对偶与 Carleson 测度刻画。一作已发表（2023）。",
  },
};
