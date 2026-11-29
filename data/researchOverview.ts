import { LocalizedText } from "../types";

export const researchOrder = [
  "validation",
  "calibration",
  "watermark",
  "fourier",
  "campanato",
] as const;

export type ResearchId = (typeof researchOrder)[number];

interface Overview {
  name: LocalizedText;
  pillar: LocalizedText;
  hookBadge: LocalizedText;
  statusBadge: LocalizedText;
  why: LocalizedText;
  skills: LocalizedText;
  keywords: { term: LocalizedText; meaning: LocalizedText }[];
}

export const researchOverview: Record<string, Overview> = {
  validation: {
    name: { en: "Model Validation (FMMT)", zh: "仿真模型统计验证 (FMMT)" },
    pillar: { en: "Simulator Reliability", zh: "仿真模型可靠性" },
    hookBadge: {
      en: "p = 0.0028 vs. baseline 0.165 · 6-region map",
      zh: "检出经典方法漏检偏差 · 6 区域精准定位",
    },
    statusBadge: {
      en: "Flagship · Technometrics (Under Review)",
      zh: "代表作 · Technometrics 在审",
    },
    why: {
      en: "Instead of a vague global pass/fail that dilutes localized physics errors, FMMT detects discrepancy with high power and tells domain scientists which operating regimes require model refinement.",
      zh: "告别把局部误差稀释掉的单一全局“合格/不合格”判断：FMMT 兼具高功效全局检出与严格多重比较控制下的分区域定位，直接指出需要改进物理机理的工况区间。",
    },
    skills: {
      en: "I lead the frequency-domain test derivation and asymptotic proofs, develop the open-source Python package (FMMT), and run all simulation studies and the turbulence benchmark.",
      zh: "我主导频域最大模检验的理论推导与渐近分布证明，独立开发开源 Python 工具包 FMMT，并完成全部数值模拟与湍流剪切层实证分析。",
    },
    keywords: [
      {
        term: { en: "Fourier Maximum Modulus", zh: "Fourier 最大模统计量" },
        meaning: {
          en: "Focusing test power on the strongest studentized low-frequency discrepancy coordinate rather than summing noisy high-frequency terms.",
          zh: "聚焦最强的学生化低频偏差坐标，避免能量被高频噪声维度稀释。",
        },
      },
      {
        term: { en: "Subdomain Localization", zh: "子区域偏差定位" },
        meaning: {
          en: "Testing predefined physical regimes with family-wise error control to pinpoint where a simulator disagrees with reality.",
          zh: "在控制整体误报率的前提下对预设物理工况分区检验，定位仿真失效位置。",
        },
      },
      {
        term: { en: "Residual KRR", zh: "残差核岭回归" },
        meaning: {
          en: "Nonparametric estimation of structured discrepancy between physical measurements and interpolated simulator outputs.",
          zh: "从带噪物理观测与模拟器插值之差中非参数提取平滑系统偏差。",
        },
      },
    ],
  },
  calibration: {
    name: { en: "Unified Model Calibration", zh: "计算机模型统一校准框架" },
    pillar: { en: "Simulator Reliability", zh: "仿真模型可靠性" },
    hookBadge: {
      en: "41% parameter shift across norms · Unified UQ",
      zh: "揭示 41% 参数偏移 · 统一不确定性量化",
    },
    statusBadge: {
      en: "IISE Transactions (Under Review)",
      zh: "IISE Transactions 在审",
    },
    why: {
      en: "When a simulator is an approximation of reality, “best parameter” has no meaning until you specify what physical behavior must match. Our unified Hilbert-space framework makes that target explicit and delivers valid frequentist confidence intervals.",
      zh: "当物理模拟器存在结构性近似时，脱离匹配目标谈“最优参数”往往会造成虚假确定性。我们的统一 Hilbert 空间框架将幅值匹配与导数动力学匹配纳入同一理论，并给出可靠的频数派置信区间。",
    },
    skills: {
      en: "I lead the unified Hilbert-space estimation theory and plug-in uncertainty quantification proofs, Python implementation, and the cardiac sodium ion-channel study.",
      zh: "我主导统一 Hilbert 空间估计框架与插入式不确定性量化的理论推导、Python 算法实现，以及心脏钠离子通道实证研究。",
    },
    keywords: [
      {
        term: { en: "Sobolev W¹ Calibration", zh: "Sobolev W¹ 范数校准" },
        meaning: {
          en: "Choosing simulator parameters that match both response amplitude and rates of change (derivatives).",
          zh: "同时惩罚响应幅值误差与一阶导数（变化率）误差的参数校准目标。",
        },
      },
      {
        term: { en: "Model Misspecification", zh: "模型设定偏差" },
        meaning: {
          en: "When no parameter setting makes the mathematical simulator identical to the true physical process.",
          zh: "不存在任何一组参数能让数学模拟器与真实物理过程完全重合的情形。",
        },
      },
      {
        term: { en: "Plug-in UQ", zh: "插入式不确定性量化" },
        meaning: {
          en: "Asymptotically valid confidence intervals for norm-defined target parameters without Bayesian prior tuning.",
          zh: "无需主观先验设定的、针对各范数目标参数的渐近有效置信区间构造。",
        },
      },
    ],
  },
  watermark: {
    name: { en: "LLM Watermark Linkability", zh: "LLM 文本水印无密钥关联检验" },
    pillar: { en: "AI Text Privacy", zh: "AI 文本隐私与溯源" },
    hookBadge: {
      en: "Keyless privacy audit · Reference calibration",
      zh: "无密钥隐私审计 · 匹配参考集控制误报",
    },
    statusBadge: {
      en: "Ongoing Research",
      zh: "前沿在研项目",
    },
    why: {
      en: "Watermarks are built for authorized detection, yet reusing a key can unintentionally make anonymous text collections linkable to outsiders. Valid linkability testing requires matched reference calibration so shared topics are never mistaken for shared keys.",
      zh: "水印原本服务于持有密钥的检测方，但复用密钥可能让无密钥外部观察者将不同文本集合关联起来。通过引入匹配参考集与可交换性校准，才能在剥离主题巧合的同时实现严格的统计推断。",
    },
    skills: {
      en: "I lead the statistical problem formulation, exchangeability-based testing theory, algorithm implementation, and controlled LLM evaluation design.",
      zh: "我主导无密钥可关联性的统计形式化、基于可交换性的参考集校准检验理论、代码实现与受控 LLM 实验设计。",
    },
    keywords: [
      {
        term: { en: "Keyless Linkability", zh: "无密钥可关联性" },
        meaning: {
          en: "Testing whether two text collections share a generation watermark key without access to that secret key.",
          zh: "在不掌握私有水印密钥的条件下，检验两组文本是否共享同一生成水印配置。",
        },
      },
      {
        term: { en: "Reference Calibration", zh: "参考集合校准" },
        meaning: {
          en: "Benchmarking target collision scores against matched independent-key corpora to cancel natural language overlap.",
          zh: "利用同分布独立密钥参考语料建立基准，抵消自然语言习惯与同主题词汇带来的背景碰撞。",
        },
      },
      {
        term: { en: "Exchangeability", zh: "可交换性条件" },
        meaning: {
          en: "The probabilistic symmetry condition ensuring finite-sample false-positive control when ranking collision scores.",
          zh: "保证基于参考集排序检验具备严格假阳性率控制的概率对称性假设。",
        },
      },
    ],
  },
  fourier: {
    name: { en: "Anisotropic Fourier Analysis", zh: "各向异性 Hardy 空间 Fourier 分析" },
    pillar: { en: "Harmonic Analysis Foundation", zh: "调和分析理论基石" },
    hookBadge: {
      en: "Live space–frequency geometry · Published 2024",
      zh: "空频对偶几何 · 2024 正式发表（一作）",
    },
    statusBadge: {
      en: "Published · Acta Math. Appl. Sin. (2024)",
      zh: "已发表 · 应用数学学报英文版 (2024)",
    },
    why: {
      en: "Understanding how directional scaling reshapes frequency spectra provides sharp analytic control over singular distributions—and forms the pure-mathematical backbone behind my frequency-domain statistical methodology.",
      zh: "刻画多方向非均匀伸缩如何重塑频谱结构，不仅解决了广义函数空间中 Fourier 变换的连续代表与不等式估计，也为我后续发展频域统计检验奠定了坚实的数学功底。",
    },
    skills: {
      en: "First-author mathematical formulation and rigorous functional-analytic proofs in anisotropic ball quasi-Banach Hardy spaces.",
      zh: "第一作者完成各向异性球拟 Banach Hardy 空间中 Fourier 正则性与不等式的构造与严格证明。",
    },
    keywords: [
      {
        term: { en: "Transpose Dilation", zh: "转置伸缩对偶" },
        meaning: {
          en: "Stretching space by matrix Aᵏ compresses frequency space inversely via (Aᵀ)ᵏ.",
          zh: "空间域按矩阵 Aᵏ 拉伸时，频域按其转置矩阵 (Aᵀ)ᵏ 产生精确的逆向压缩。",
        },
      },
      {
        term: { en: "Anisotropic Hardy Spaces", zh: "各向异性 Hardy 空间" },
        meaning: {
          en: "Function spaces capturing cancellation and multi-scale singular behavior when axes scale at distinct rates.",
          zh: "在坐标轴具有不同伸缩速率时刻画消失矩与多尺度奇异性的函数空间。",
        },
      },
      {
        term: { en: "Hardy–Littlewood Inequalities", zh: "Hardy–Littlewood 不等式" },
        meaning: {
          en: "Quantitative integrability and decay bounds linking a distribution’s Hardy norm to its Fourier spectrum.",
          zh: "将分布的 Hardy 空间范数与其 Fourier 变换的衰减和可积性定量联系起来的经典不等式推广。",
        },
      },
    ],
  },
  campanato: {
    name: { en: "Campanato Spaces & Oscillation", zh: "各向异性 Campanato 空间与局部振荡" },
    pillar: { en: "Harmonic Analysis Foundation", zh: "调和分析理论基石" },
    hookBadge: {
      en: "−98.6% local trend removal · Published 2023",
      zh: "多尺度去趋势振荡刻画 · 2023 发表（一作）",
    },
    statusBadge: {
      en: "Published · Anal. Math. Phys. (2023)",
      zh: "已发表 · Anal. Math. Phys. (2023)",
    },
    why: {
      en: "Projecting out local polynomials isolates intrinsic multi-scale roughness from smooth background trends—yielding exact Hardy–Campanato duality in pure mathematics and mirroring residual discrepancy extraction in statistics.",
      zh: "在局部区域投影消去多项式趋势，能够精准剥离背景斜率、提炼内禀振荡——这一思想在纯数学中建立了 Hardy–Campanato 对偶刻画，在统计中则与残差偏差提取一脉相承。",
    },
    skills: {
      en: "First-author development of anisotropic ball Campanato spaces, proving Hardy-space duality and Littlewood–Paley / Carleson measure characterizations.",
      zh: "第一作者建立各向异性球 Campanato 型空间理论，证明其与 Hardy 空间的对偶关系及 Littlewood–Paley 与 Carleson 测度等价刻画。",
    },
    keywords: [
      {
        term: { en: "Polynomial Projection", zh: "局部多项式正交投影" },
        meaning: {
          en: "Removing the best L² polynomial trend up to degree d on region Bₖ so only higher-order oscillation remains.",
          zh: "在局部区域 Bₖ 上减去最佳 d 次多项式逼近，仅保留无法被低阶趋势解释的振荡。",
        },
      },
      {
        term: { en: "Hardy–Campanato Duality", zh: "Hardy–Campanato 对偶" },
        meaning: {
          en: "Representing every continuous linear functional on an anisotropic Hardy space via local polynomial oscillation norms.",
          zh: "用局部多项式振荡范数完整刻画各向异性 Hardy 空间上的全部连续线性泛函。",
        },
      },
      {
        term: { en: "Carleson Measures", zh: "Carleson 测度刻画" },
        meaning: {
          en: "Geometric time-scale energy characterizations connecting boundary oscillation to interior Littlewood–Paley square functions.",
          zh: "连接多尺度小波/卷积能量分布与边界局部振荡的几何测度刻画。",
        },
      },
    ],
  },
};
