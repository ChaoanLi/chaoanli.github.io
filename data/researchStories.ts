import { LocalizedText } from "../types";

interface ResearchStory {
  question: LocalizedText;
  answer: LocalizedText;
  contribution: LocalizedText;
  guide: LocalizedText;
}

export const researchStories: Record<string, ResearchStory> = {
  validation: {
    question: {
      en: "Your simulator captures the overall trend. Where does its physics still break down?",
      zh: "仿真模型抓住了整体趋势，但它在哪些物理条件下悄悄失效？",
    },
    answer: {
      en: "In engineering and physical sciences, a simulator rarely fails everywhere at once—it breaks in specific operating regimes while noisy measurements obscure the boundary. Classic global nonparametric tests dilute localized discrepancies across the domain and give engineers zero regional guidance. Our Fourier Maximum Modulus Test (FMMT) solves both detection and localization in one rigorous framework.",
      zh: "在科学与工程仿真中，计算机模型很少在所有工况下同时崩溃，而往往在特定物理区间发生系统性偏离；实验噪声与稀疏采样又进一步掩盖了边界。传统全局非参数检验会将局部误差稀释在整个定义域上，导致漏检且无法定位。我们提出的 Fourier 最大模检验（FMMT）在同一统计框架内同时实现了高功效检出与分区域精准定位。",
    },
    contribution: {
      en: "FMMT combines residual kernel ridge regression with studentized, frequency-weighted Fourier modulus statistics. On the compressible shear-layer turbulence benchmark, FMMT detects global discrepancy (p = 0.0028) where two Neumeyer–Dette (2003) baseline tests fail to reject (p = 0.165, 0.290), and pinpoints the exact Mach subdomains driving model breakdown.",
      zh: "FMMT 将残差核岭回归与学生化加权 Fourier 最大模统计量相结合。在可压缩湍流剪切层基准实验中，面对两种经典 Neumeyer–Dette (2003) 检验均未检出差异（p = 0.165, 0.290）的难题，FMMT 不仅全局显著检出偏差（p = 0.0028），还在多重比较控制下精准锁定了模型失效的马赫数核心区间。",
    },
    guide: {
      en: "Click any benchmark card or step through 01 → 03 to compare physical observations, extracted KRR discrepancy, and the head-to-head showdown between ND2003 and FMMT.",
      zh: "点击上方对比卡片或沿 01 → 03 逐步交互，直观比较风洞实测、残差 KRR 偏差曲线，以及 ND2003 基线与 FMMT 六区域诊断的正面对比。",
    },
  },
  calibration: {
    question: {
      en: "When two calibrated curves look almost identical, why do their physical parameters differ by 41%?",
      zh: "当两条校准曲线肉眼几乎重合，为什么推算出的物理参数会相差 41%？",
    },
    answer: {
      en: "Because every mechanistic simulator simplifies reality, no parameter setting matches both response levels and rates of change simultaneously. Standard least-squares calibration locks onto amplitude alone and reports narrow confidence intervals—hiding how strongly inferred physical rate constants shift when derivative dynamics matter.",
      zh: "由于机理模型总包含对真实世界的简化，没有任何一组参数能同时完美匹配观测幅值与动态变化率。常规最小二乘（L²）校准只盯着幅值误差并给出看似很窄的置信区间，却掩盖了一个关键事实：一旦科学问题关注激活或衰减斜率，推算出的底层物理速率常数会发生剧烈偏移。",
    },
    contribution: {
      en: "We establish a unified frequentist Hilbert-space calibration framework covering L², Sobolev W¹, and RKHS objectives, complete with asymptotic plug-in uncertainty quantification. In a 4-state cardiac sodium ion-channel study, switching from L² to Sobolev W¹ leaves the fitted current curve visually close yet shifts rate parameter θ₂ by −40.7% and separates θ₁’s 95% confidence intervals completely.",
      zh: "我们建立了涵盖 L²、Sobolev W¹ 与 RKHS 的统一频数派 Hilbert 空间校准框架，并导出严格的插入式不确定性量化理论。在四状态心脏钠离子通道案例中，从 L² 切换到兼顾斜率的 Sobolev W¹ 仅使拟合曲线发生细微变化，却令转移速率 θ₂ 偏移 −40.7%，且 θ₁ 的 95% 置信区间完全不重叠。",
    },
    guide: {
      en: "Toggle between “Current Curve f(x)” and “Rate of Change df/dx” on the left while watching the Markov rate parameters and 95% CIs shift on the right.",
      zh: "在左侧一键切换“电流响应曲线 f(x)”与“激活/失活变化率 df/dx”，同时观察右侧马氏速率参数点估计与 95% 置信区间的大幅位移。",
    },
  },
  watermark: {
    question: {
      en: "Without knowing the secret watermark key, can an outsider statistically link two text collections?",
      zh: "完全不知道私有水印密钥，外部观察者能把两组文本关联起来吗？",
    },
    answer: {
      en: "LLM watermarks embed subtle greenlist biases so a key holder can verify provenance. Yet if a watermark key is reused across users or corpora, repeated context–continuation patterns leave a statistical footprint visible even without the key—creating an overlooked privacy & linkability surface that naive overlap metrics misjudge due to shared topics.",
      zh: "大语言模型水印通过伪随机绿名单偏置帮助持有密钥的平台识别生成文本。然而，一旦同一密钥在不同文档集合间被复用，“上下文→后续词”的重复碰撞就会留下无需密钥也能捕捉的统计痕迹；但直接统计词组重叠又极易把“同一主题的自然表达”误判为“共享密钥”。",
    },
    contribution: {
      en: "This ongoing work formulates keyless watermark linkability as a rigorous statistical hypothesis test. By calibrating target collision scores against matched independent-key reference collections under explicit exchangeability conditions, our approach separates genuine key-reuse traces from topic and language-habit confounding.",
      zh: "本在研工作将无密钥水印可关联性形式化为严格的统计检验问题：通过构造同分布独立密钥参考集合并在可交换性条件下校准目标碰撞得分，有效剥离专业术语和语言习惯造成的假阳性干扰，分离出真实的密钥复用信号。",
    },
    guide: {
      en: "Switch between Scenario 1 (False-Alarm Trap on shared topics) and Scenario 2 (Reused Key Signal) to see why reference calibration is essential.",
      zh: "在“同主题假阳性陷阱”与“密钥复用真实信号”之间切换，直观看到为什么没有匹配参考集就会误报，而参考集校准能精准控误报。",
    },
  },
  fourier: {
    question: {
      en: "When space stretches at different rates along different axes, how does that geometry transform the spectrum?",
      zh: "当空间沿不同方向按不同速率拉伸，频谱几何会发生怎样的对偶变形？",
    },
    answer: {
      en: "Many physical and PDE systems exhibit anisotropic scaling—waves or diffusions spread faster along one coordinate than another. Classical isotropic harmonic analysis treats all directions identically; capturing anisotropic singularity and spectral decay requires tracking how spatial matrix dilations Aᵏ induce transpose compressions (Aᵀ)ᵏ in frequency space.",
      zh: "在偏微分方程与物理场中，不同坐标方向往往遵循不同阶的扩散或传播尺度（各向异性）。经典调和分析默认各方向同速缩放；要刻画非均匀几何下的奇异分布与频谱衰减，必须追踪空间矩阵伸缩 Aᵏ 在频域诱发的转置逆向压缩 (Aᵀ)ᵏ。",
    },
    contribution: {
      en: "In this first-author paper, we prove that distributions in anisotropic Hardy spaces associated with general ball quasi-Banach function spaces admit continuous Fourier representatives, establish pointwise decay estimates, and generalize classical Hardy–Littlewood Fourier inequalities.",
      zh: "在这篇第一作者论文中，我们在一般球拟 Banach 函数空间关联的各向异性 Hardy 空间框架下，严格证明了分布的 Fourier 变换具有连续函数代表，给出逐点增长/消失估计，并推广了经典的 Hardy–Littlewood 不等式。",
    },
    guide: {
      en: "Drag the live scale slider k ∈ [−1, 1] to watch vertical 4ᵏ stretching in space compress the Fourier magnitude into a sharp horizontal spectral ridge.",
      zh: "拖动尺度滑块 k ∈ [−1, 1]，实时观察空间纵向 4ᵏ 快速拉伸如何将右侧 Fourier 模谱压缩成锐利的水平频带。",
    },
  },
  campanato: {
    question: {
      en: "How do we isolate genuine multi-scale oscillation hidden underneath a smooth local trend?",
      zh: "如何剥离平滑局部趋势的掩盖，精确刻画剩余的高阶振荡？",
    },
    answer: {
      en: "A steep local slope can make a smooth function look volatile to raw variance metrics. By projecting out the best-fitting polynomial of degree d on each anisotropic ball Bₖ = AᵏΔ, the residual isolates pure higher-order fluctuation—revealing how smoothness and roughness behave across scales.",
      zh: "显著的局部斜率会让原本光滑的函数在普通方差指标下显得剧烈波动。通过在每个各向异性球 Bₖ = AᵏΔ 上正交投影减去最佳 d 次多项式，残差便能剥离低阶趋势、仅保留纯粹的高阶局部振荡。",
    },
    contribution: {
      en: "In this first-author paper, we construct anisotropic ball Campanato-type spaces via local polynomial oscillation, prove that they form the exact dual spaces of anisotropic Hardy spaces, and establish equivalent Littlewood–Paley and Carleson measure characterizations.",
      zh: "在这篇第一作者论文中，我们基于局部多项式振荡建立各向异性球 Campanato 型函数空间，严格证明其恰好为相应各向异性 Hardy 空间的对偶空间，并给出了 Littlewood–Paley 与 Carleson 测度等价刻画。",
    },
    guide: {
      en: "Toggle between d = 0 (constant mean) and d = 1 (affine plane) across scales k = −1, 0, +1 to see up to 98.6% of local variation removed as trend.",
      zh: "在尺度 k = −1, 0, +1 下切换 d = 0（去均值）与 d = 1（去线性平面），直观看到小尺度下高达 98.6% 的变化被趋势解释。",
    },
  },
};
