import React, { useEffect, useState } from "react";
import { Language } from "../types";
import data from "../data/validation-story.json";
import pvaluesCsv from "../data/validation-pvalues.csv?raw";
import { parseValidationResults } from "../data/validation-results.mjs";

const savedRows = parseValidationResults(pvaluesCsv);
const ndK1 = savedRows.find((r: any) => r.test === "ND2003 K1");
const ndK2 = savedRows.find((r: any) => r.test === "ND2003 K2");

const BLUE = "#1d5fa7";
const GREEN = "#18634b";
const CORAL = "#c2410c";
const CRIMSON = "#b42318";
const INK = "#1b2421";

const formatP = (n: number) =>
  n < 0.0001 ? n.toExponential(2) : n < 0.01 ? n.toFixed(4) : n.toFixed(3);

const linePath = (
  points: { x: number }[],
  xMap: (v: number) => number,
  yMap: (p: any) => number,
) =>
  points
    .map((p, i) => `${i ? "L" : "M"}${xMap(p.x).toFixed(2)},${yMap(p).toFixed(2)}`)
    .join(" ");

const areaRibbonPath = (
  points: { x: number; model: number; discrepancy: number }[],
  xMap: (v: number) => number,
  yTop: (p: any) => number,
  yBot: (p: any) => number,
) => {
  const forward = points
    .map((p, i) => `${i ? "L" : "M"}${xMap(p.x).toFixed(2)},${yTop(p).toFixed(2)}`)
    .join(" ");
  const backward = [...points]
    .reverse()
    .map((p) => `L${xMap(p.x).toFixed(2)},${yBot(p).toFixed(2)}`)
    .join(" ");
  return `${forward} ${backward} Z`;
};

function subdomainPalette(domain: any) {
  if (!domain.reject) {
    return {
      barFill: "#eef2f6",
      barStroke: "#cbd5e1",
      tintFill: "#f1f5f9",
      text: "#64748b",
      verdictEn: "n.s.",
      verdictZh: "未显著",
    };
  }
  const p = domain.adjustedP ?? domain.p;
  if (p < 1e-5) {
    return {
      barFill: "#b42318",
      barStroke: "#7a160f",
      tintFill: "#fde8e4",
      text: "#ffffff",
      verdictEn: "PEAK ERROR",
      verdictZh: "核心失效区",
    };
  }
  if (p < 1e-3) {
    return {
      barFill: "#d9531e",
      barStroke: "#9a3412",
      tintFill: "#fef0e6",
      text: "#ffffff",
      verdictEn: "Detected",
      verdictZh: "显著偏差",
    };
  }
  return {
    barFill: "#e8833a",
    barStroke: "#b45309",
    tintFill: "#fff6eb",
    text: "#ffffff",
    verdictEn: "Detected",
    verdictZh: "检出偏差",
  };
}

export default function ValidationCaseStory({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);

  // Default to Global (0) so all 32 observations and all 6 aligned zones shine at full clarity on zero clicks;
  // clicking any subdomain cell S1..S6 focuses that Mach regime!
  const [selectedDomain, setSelectedDomain] = useState<number>(0);
  const [topMode, setTopMode] = useState<"physical" | "residual">("physical");
  const [hoveredObs, setHoveredObs] = useState<number | null>(null);
  const [coefficient, setCoefficient] = useState<number>(0);

  const [narrow, setNarrow] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 600px)").matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 600px)");
    const update = () => setNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const domain = data.domains[selectedDomain];
  const winning = domain.coefficients.reduce(
    (best, c, i, all) => (c.score > all[best].score ? i : best),
    0,
  );
  const active = domain.coefficients[coefficient] ?? domain.coefficients[winning];
  const basisAmplitude = Math.max(...active.basis.map((v) => Math.abs(v.h))) || 1;
  const integrandAmplitude =
    Math.max(...active.basis.map((v) => Math.abs(v.integrand))) || 1;

  const chooseDomain = (idx: number) => {
    setSelectedDomain(idx);
    const nextDom = data.domains[idx];
    const nextWin = nextDom.coefficients.reduce(
      (best, c, j, all) => (c.score > all[best].score ? j : best),
      0,
    );
    setCoefficient(nextWin);
  };

  useEffect(() => {
    setCoefficient(winning);
  }, []);

  // Unified SVG coordinate system: shared Mach axis [0, 1.5] across ALL 3 tracks!
  const svgW = narrow ? 560 : 900;
  const plotLeft = narrow ? 56 : 186; // Left margin holds track titles on desktop!
  const plotRight = svgW - 22;
  const x = (mc: number) => plotLeft + (mc / 1.5) * (plotRight - plotLeft);

  // Track 1 (Top): Physical response or Residual curve (y = 30 .. 228)
  const yTopPlot = (val: number) =>
    topMode === "physical"
      ? 224 - ((val - 0.25) / 1.2) * 188
      : 132 - (val / 0.5) * 92;

  const isInside = (mc: number) =>
    selectedDomain === 0 ||
    (mc >= domain.low && (domain.high === 1.5 ? mc <= domain.high : mc < domain.high));

  const maxDensity = Math.max(...data.curve.map((c) => c.density)) || 1;
  const yTicks = topMode === "physical" ? [0.4, 0.7, 1.0, 1.3] : [-0.4, -0.2, 0, 0.2, 0.4];
  const obsPoint = hoveredObs !== null ? data.observations[hoveredObs] : null;

  return (
    <div className="validation-story">
      <div className="vs-workbench">
        {/* Compact Top Bar */}
        <div className="vs-top-bar">
          <div className="vs-top-meta">
            <span className="vs-live-tag">
              {t("REAL TURBULENCE BENCHMARK", "真实湍流风洞基准")}
            </span>
            <strong>
              {t(
                "Compressible Shear Layer · 32 measurements vs. 11 CFD runs",
                "可压缩剪切层 · 32 个风洞实测点 vs. 11 次 CFD 仿真",
              )}
            </strong>
          </div>

          <div
            className="vs-mode-switch"
            role="group"
            aria-label={t("Switch top plot between raw response and extracted residual", "切换原始响应或残差视图")}
          >
            <button
              type="button"
              aria-pressed={topMode === "physical"}
              onClick={() => setTopMode("physical")}
            >
              {t("Physical Response Φ(Mc)", "物理响应曲线 Φ(Mc)")}
            </button>
            <button
              type="button"
              aria-pressed={topMode === "residual"}
              onClick={() => setTopMode("residual")}
            >
              {t("Extracted Discrepancy δ̂(Mc)", "剥离噪声后的系统偏差 δ̂(Mc)")}
            </button>
          </div>
        </div>

        {/* ZERO-CLICK THREE-TRACK VERTICALLY ALIGNED FIGURE */}
        <div className="vs-aligned-stage">
          <figure className="vs-main-figure">
            <svg
              viewBox={`0 0 ${svgW} 418`}
              role="img"
              aria-label={t(
                "Vertically aligned comparison on Mach 0 to 1.5: top shows physical wind-tunnel observations falling below the CFD simulator in Mach 0.5 to 1.0; middle shows classic Neumeyer-Dette global tests missing the error (p=0.165, 0.290); bottom shows our FMMT detecting globally (p=0.0028) and pinpointing Mach 0.75 to 1.00 (p=1.69e-6).",
                "沿马赫数 0 到 1.5 严格上下对齐的三层对比图：上层展示风洞实测在中高马赫区系统低于仿真预测；中层展示经典 Neumeyer-Dette 全局检验漏检（p=0.165, 0.290）；下层展示我们的 FMMT 全局检出（p=0.0028）并精准锁定马赫 0.75–1.00 核心失效区（p=1.69e-6）。",
              )}
            >
              {/* Subtle vertical subdomain guide lines linking Top Plot -> Baseline -> FMMT */}
              {data.domains.slice(1).map((r, i) => {
                const pal = subdomainPalette(r);
                const focused = selectedDomain === i + 1;
                return (
                  <g key={i}>
                    {r.reject && (
                      <rect
                        x={x(r.low)}
                        y="26"
                        width={x(r.high) - x(r.low)}
                        height="204"
                        fill={pal.tintFill}
                        opacity={selectedDomain === 0 ? 0.45 : focused ? 0.85 : 0.15}
                      />
                    )}
                    {i > 0 && (
                      <line
                        x1={x(r.low)}
                        x2={x(r.low)}
                        y1="26"
                        y2="382"
                        stroke="#dde4df"
                        strokeDasharray="3 4"
                      />
                    )}
                  </g>
                );
              })}

              {/* ================= TRACK 1: PHYSICAL DATA VS SIMULATOR ================= */}
              {!narrow && (
                <g className="vs-track-label-group">
                  <text x="14" y="46" className="vs-track-kicker">
                    {t("1. PHYSICAL REALITY", "1. 物理实测与仿真")}
                  </text>
                  <text x="14" y="65" className="vs-track-sub">
                    {topMode === "physical"
                      ? t("Gap opens at Mc > 0.4", "Mc > 0.4 出现系统偏离")
                      : t("KRR extracts trough", "核回归提取系统负偏差")}
                  </text>
                </g>
              )}

              {yTicks.map((v) => (
                <g key={v}>
                  <line
                    x1={plotLeft}
                    x2={plotRight}
                    y1={yTopPlot(v)}
                    y2={yTopPlot(v)}
                    stroke={v === 0 ? "#7c8d84" : "#e5ebe7"}
                    strokeDasharray={v === 0 ? "5 4" : undefined}
                  />
                  <text x={plotLeft - 8} y={yTopPlot(v) + 4} textAnchor="end" className="vs-tick-text">
                    {v.toFixed(1)}
                  </text>
                </g>
              ))}

              <text x={plotLeft} y="16" className="vs-axis-title">
                {topMode === "physical"
                  ? t("Compressibility factor Φ", "可压缩性因子 Φ")
                  : t("Residual / Discrepancy (Observed − Simulator)", "观测残差与系统偏差 (实测 − 仿真)")}
              </text>

              {/* Shaded Overprediction Ribbon in Physical Mode */}
              {topMode === "physical" && (
                <>
                  <path
                    d={areaRibbonPath(
                      data.curve,
                      x,
                      (p) => yTopPlot(p.model),
                      (p) => yTopPlot(p.model + p.discrepancy),
                    )}
                    fill={CORAL}
                    opacity="0.16"
                  />
                  <path
                    d={linePath(data.curve, x, (p) => yTopPlot(p.model + p.discrepancy))}
                    fill="none"
                    stroke={CORAL}
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                  />
                  {/* Direct callout annotation on the gap */}
                  <text
                    x={x(0.875)}
                    y={yTopPlot(0.41)}
                    textAnchor="middle"
                    className="vs-gap-annotation"
                  >
                    {t("Simulator overpredicts Φ here", "仿真在此区间持续高估物理响应")}
                  </text>
                </>
              )}

              {/* Observation density silhouette + residual stems in Residual Mode */}
              {topMode === "residual" && (
                <>
                  <path
                    d={`${data.curve
                      .map(
                        (p, i) =>
                          `${i ? "L" : "M"}${x(p.x).toFixed(2)},${(
                            230 -
                            (p.density / maxDensity) * 24
                          ).toFixed(2)}`,
                      )
                      .join(" ")} L${x(1.5).toFixed(2)},230 L${x(0).toFixed(2)},230 Z`}
                    fill={BLUE}
                    opacity="0.12"
                  />
                  {data.observations.map((p, i) => (
                    <line
                      key={i}
                      x1={x(p.x)}
                      x2={x(p.x)}
                      y1={yTopPlot(0)}
                      y2={yTopPlot(p.residual)}
                      stroke={BLUE}
                      opacity={isInside(p.x) ? 0.25 : 0.08}
                    />
                  ))}
                </>
              )}

              {/* Simulator or KRR Discrepancy Curve */}
              <path
                d={linePath(data.curve, x, (p) =>
                  yTopPlot(topMode === "physical" ? p.model : p.discrepancy),
                )}
                fill="none"
                stroke={topMode === "physical" ? INK : GREEN}
                strokeWidth="2.8"
              />

              {/* 11 CFD Simulator Squares */}
              {topMode === "physical" &&
                data.simulator.map((p, i) => (
                  <rect
                    key={i}
                    x={x(p.x) - 3.4}
                    y={yTopPlot(p.y) - 3.4}
                    width="6.8"
                    height="6.8"
                    fill="#fff"
                    stroke={INK}
                    strokeWidth="1.5"
                  />
                ))}

              {/* 32 Physical Observation Circles */}
              {data.observations.map((p, i) => {
                const activePt = isInside(p.x);
                const hovered = hoveredObs === i;
                return (
                  <circle
                    key={i}
                    className="vs-observation"
                    cx={x(p.x)}
                    cy={yTopPlot(topMode === "physical" ? p.y : p.residual)}
                    r={hovered ? 6.4 : activePt ? 4.6 : 3.6}
                    fill={hovered ? CRIMSON : BLUE}
                    stroke="#fff"
                    strokeWidth="1.2"
                    opacity={activePt ? 1 : 0.22}
                    onMouseEnter={() => setHoveredObs(i)}
                    onMouseLeave={() => setHoveredObs(null)}
                  />
                );
              })}

              {/* ================= TRACK 2: CLASSIC BASELINE (ND2003) ================= */}
              {!narrow && (
                <g className="vs-track-label-group">
                  <text x="14" y="274" className="vs-track-kicker is-muted">
                    {t("2. CLASSIC TESTS", "2. 经典全局检验")}
                  </text>
                  <text x="14" y="291" className="vs-track-sub">
                    Neumeyer–Dette (2003)
                  </text>
                </g>
              )}

              <rect
                x={x(0)}
                y="256"
                width={x(1.5) - x(0)}
                height="40"
                rx="7"
                fill="#e9eef3"
                stroke="#cbd5e1"
              />
              <text
                x={x(0.75)}
                y="281"
                textAnchor="middle"
                className="vs-baseline-bar-text"
              >
                {narrow
                  ? t(
                      `ND2003 Missed: K1 p=${ndK1?.p_value.toFixed(3) ?? "0.165"}, K2 p=${ndK2?.p_value.toFixed(3) ?? "0.290"} · 0 localization`,
                      `经典 ND2003 漏检：K1 p=${ndK1?.p_value.toFixed(3) ?? "0.165"}, K2 p=${ndK2?.p_value.toFixed(3) ?? "0.290"}（无局部定位）`,
                    )
                  : t(
                      `✗ Fails to reject globally (K1 p = ${ndK1?.p_value.toFixed(3) ?? "0.165"} · K2 p = ${ndK2?.p_value.toFixed(3) ?? "0.290"}) — local error diluted & zero regional guidance`,
                      `✗ 全局未检出差异（K1 p = ${ndK1?.p_value.toFixed(3) ?? "0.165"} · K2 p = ${ndK2?.p_value.toFixed(3) ?? "0.290"}）—— 局部偏差被稀释，且无法定位失效区间`,
                    )}
              </text>

              {/* ================= TRACK 3: OUR METHOD (FMMT 6-ZONE BULLSEYE) ================= */}
              {!narrow && (
                <g
                  className="vs-track-label-group"
                  style={{ cursor: "pointer" }}
                  onClick={() => chooseDomain(0)}
                >
                  <text x="14" y="330" className="vs-track-kicker is-ours">
                    {t("3. OUR FMMT", "3. 我们的 FMMT")}
                  </text>
                  <text x="14" y="348" className="vs-track-global-hit">
                    {t(`✓ Global p = ${formatP(data.domains[0].p)}`, `✓ 全局检出 p = ${formatP(data.domains[0].p)}`)}
                  </text>
                  <text x="14" y="364" className="vs-track-sub">
                    {t("Click any zone →", "点击任意子区间查看 →")}
                  </text>
                </g>
              )}

              {data.domains.slice(1).map((r, i) => {
                const idx = i + 1;
                const pal = subdomainPalette(r);
                const cellX = x(r.low) + 2;
                const cellW = x(r.high) - x(r.low) - 4;
                const isSel = selectedDomain === idx;
                const pVal = r.adjustedP ?? r.p;
                return (
                  <g
                    key={idx}
                    style={{ cursor: "pointer" }}
                    onClick={() => chooseDomain(selectedDomain === idx ? 0 : idx)}
                  >
                    <rect
                      x={cellX}
                      y="312"
                      width={cellW}
                      height="62"
                      rx="7"
                      fill={pal.barFill}
                      stroke={isSel ? INK : pal.barStroke}
                      strokeWidth={isSel ? 2.4 : 1}
                    />
                    <text
                      x={cellX + cellW / 2}
                      y="333"
                      textAnchor="middle"
                      fill={pal.text}
                      fontWeight="700"
                      fontSize={narrow ? "10.5" : "11.5"}
                    >
                      S{idx} {!narrow && `· ${en ? pal.verdictEn : pal.verdictZh}`}
                    </text>
                    <text
                      x={cellX + cellW / 2}
                      y="352"
                      textAnchor="middle"
                      fill={pal.text}
                      fontWeight="700"
                      fontSize={narrow ? "10" : "12"}
                    >
                      {r.reject ? `p=${formatP(pVal)}` : `p=${pVal.toFixed(2)}`}
                    </text>
                    <text
                      x={cellX + cellW / 2}
                      y="367"
                      textAnchor="middle"
                      fill={pal.text}
                      opacity="0.86"
                      fontSize="9.5"
                    >
                      n={r.count}
                    </text>
                  </g>
                );
              })}

              {/* Shared Mach Number Axis at Very Bottom */}
              {[0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5].map((v) => (
                <text key={v} x={x(v)} y="397" textAnchor="middle" className="vs-tick-text">
                  {v.toFixed(2).replace(/\.00$/, ".0")}
                </text>
              ))}
              <text x={plotRight} y="414" textAnchor="end" className="vs-axis-title">
                {t("Convective Mach Number Mc (shared across all 3 tracks)", "对流马赫数 Mc（三层视图严格共享同一横轴）")}
              </text>
            </svg>

            <div className="vs-legend-bar">
              <div className="vs-legend">
                <span>
                  <i style={{ background: BLUE, borderRadius: "50%" }} />
                  {t("32 wind-tunnel observations", "32 个风洞实测点")}
                </span>
                {topMode === "physical" && (
                  <>
                    <span>
                      <i className="vs-sq-key" />
                      {t("11 CFD runs & Matérn fit", "11 次 CFD 仿真与插值曲线")}
                    </span>
                    <span>
                      <i className="vs-band-key" />
                      {t("KRR estimated discrepancy gap", "核回归识别出的偏差带")}
                    </span>
                  </>
                )}
                {topMode === "residual" && (
                  <>
                    <span>
                      <i className="vs-line-key" style={{ background: GREEN }} />
                      {t("Residual KRR curve δ̂(Mc)", "残差 KRR 系统偏差曲线")}
                    </span>
                    <span>
                      <i className="vs-density-key" />
                      {t("Observation density p̂(Mc)", "观测密度分布")}
                    </span>
                  </>
                )}
              </div>

              {obsPoint ? (
                <div className="vs-hover-readout" aria-live="polite">
                  Mc = <strong>{obsPoint.x.toFixed(3)}</strong> ·{" "}
                  {t("Obs", "实测")} <strong>{obsPoint.y.toFixed(3)}</strong> ·{" "}
                  {t("Sim", "仿真")} <strong>{obsPoint.model.toFixed(3)}</strong> ·{" "}
                  {t("Residual", "残差")}{" "}
                  <strong style={{ color: obsPoint.residual < 0 ? CRIMSON : GREEN }}>
                    {obsPoint.residual > 0 ? "+" : ""}
                    {obsPoint.residual.toFixed(3)}
                  </strong>
                </div>
              ) : (
                <button
                  type="button"
                  className="vs-reset-pill"
                  onClick={() => chooseDomain(selectedDomain === 0 ? 4 : 0)}
                >
                  {selectedDomain === 0
                    ? t("Focus peak failure zone S4 (p = 1.69e-6) →", "聚焦核心失效区 S4 (p = 1.69e-6) →")
                    : t("← Show all 6 Mach regimes", "← 返回显示全部 6 个区间")}
                </button>
              )}
            </div>
          </figure>

          {/* Compact Live Diagnostic Strip */}
          <div className="vs-live-summary" aria-live="polite">
            <div className="vs-live-title">
              <span>
                {selectedDomain === 0
                  ? t("FMMT GLOBAL VERDICT · Mc ∈ [0, 1.5]", "FMMT 全局检验结论 · Mc ∈ [0, 1.5]")
                  : `${t("FOCUSED SUBDOMAIN", "当前聚焦子域")} S${selectedDomain} · Mc ∈ [${domain.low.toFixed(2)}, ${domain.high.toFixed(2)}]`}
              </span>
              <strong>
                {selectedDomain === 0
                  ? t(
                      "Global discrepancy detected (p = 0.0028) & localized to Mc ∈ [0.25, 1.25]",
                      "全局显著检出模型偏差（p = 0.0028），并锁定失效范围为 Mc ∈ [0.25, 1.25]",
                    )
                  : selectedDomain === 4
                    ? t(
                        "Primary breakdown regime: strongest statistical evidence (Bonferroni p = 1.69e-6)",
                        "模型失效最剧烈区间：Bonferroni 调整后 p = 1.69e-6（统计量 T = 8.73）",
                      )
                    : domain.reject
                      ? t(
                          `Significant simulator discrepancy (Bonferroni p = ${formatP(domain.adjustedP ?? domain.p)})`,
                          `检出显著仿真系统偏差（Bonferroni 调整后 p = ${formatP(domain.adjustedP ?? domain.p)}）`,
                        )
                      : t(
                          "Not rejected at α = 0.05 (only n = 2 boundary points; limited local power)",
                          "在 α = 0.05 下未拒绝（边界仅含 n = 2 个实验点，受限于局部样本量）",
                        )}
              </strong>
            </div>
            <dl className="vs-live-metrics">
              <div>
                <dt>{t("Sample size", "区间观测数")}</dt>
                <dd>n = {domain.count}</dd>
              </div>
              <div>
                <dt>{t("Modulus T", "最大模统计量")}</dt>
                <dd>{domain.statistic.toFixed(2)}</dd>
              </div>
              <div>
                <dt>{selectedDomain === 0 ? "p-value" : t("Adj. p-value", "校正后 p 值")}</dt>
                <dd>{formatP(domain.adjustedP ?? domain.p)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Expandable Frequency-Domain Engine for Curious Peers */}
      <details className="vs-method">
        <summary>
          <span>
            <small>
              {t(
                "WHY FMMT WINS · INTERACTIVE FREQUENCY ENGINE",
                "为什么 FMMT 不会漏检 · 交互式频域最大模引擎",
              )}
            </small>
            {t(
              "See how the 11 studentized Fourier modulus scores concentrate power on smooth model errors",
              "展开查看 11 个学生化 Fourier 坐标得分如何聚焦平滑物理偏差、避免高频噪声稀释",
            )}
          </span>
          <b aria-hidden="true">＋</b>
        </summary>
        <div className="vs-method-body">
          <div className="vs-method-domain">
            <label htmlFor="vs-method-domain">{t("Domain", "检验区间")}</label>
            <select
              id="vs-method-domain"
              value={selectedDomain}
              onChange={(e) => chooseDomain(Number(e.target.value))}
            >
              {data.domains.map((r, i) => (
                <option value={i} key={i}>
                  {i === 0
                    ? t("Whole range [0, 1.5]", "全局区间 [0, 1.5]")
                    : `S${i}: [${r.low}, ${r.high}]`}
                </option>
              ))}
            </select>
            <span>
              {t(
                "Click any frequency row to inspect its orthonormal basis wave and signed discrepancy integrand.",
                "点击任意频率分量，右侧实时展示对应基函数波形与偏差被积函数。",
              )}
            </span>
          </div>

          <div className="vs-method-grid">
            <div>
              <h4>{t("Weighted studentized scores ρⱼ |ŝⱼ| / SDⱼ", "加权标准化得分 ρⱼ |ŝⱼ| / SDⱼ")}</h4>
              <div className="vs-coefficients" role="group" aria-label="Fourier coordinates">
                {domain.coefficients.map((c, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setCoefficient(i)}
                    aria-pressed={coefficient === i}
                  >
                    <span>{c.kind === "constant" ? "const" : `${c.kind} ${c.frequency}`}</span>
                    <i>
                      <b
                        style={{
                          width: `${(c.score / domain.coefficients[winning].score) * 100}%`,
                          background: i === winning ? CRIMSON : GREEN,
                        }}
                      />
                    </i>
                    <strong>
                      {c.score.toFixed(2)}
                      {i === winning ? " ★" : ""}
                    </strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="vs-basis">
              <h4>{t("Selected basis wave & signed integrand", "所选基函数与有符号被积函数")}</h4>
              <svg viewBox="0 0 440 190" role="img" aria-label="Selected Fourier basis and integrand">
                {[56, 138].map((v) => (
                  <line key={v} x1="20" x2="420" y1={v} y2={v} stroke="#c7d2ca" />
                ))}
                <text x="20" y="18">{t("Basis wave hⱼ", "基函数 hⱼ")}</text>
                <text x="20" y="100">{t("δ̂(x)√p̂(x)hⱼ(x) integrand", "有符号偏差被积函数")}</text>
                <path
                  d={linePath(
                    active.basis,
                    (v) => 20 + ((v - domain.low) / (domain.high - domain.low)) * 400,
                    (p) => 56 - (p.h / basisAmplitude) * 28,
                  )}
                  fill="none"
                  stroke={INK}
                  strokeWidth="2"
                />
                <path
                  d={linePath(
                    active.basis,
                    (v) => 20 + ((v - domain.low) / (domain.high - domain.low)) * 400,
                    (p) => 138 - (p.integrand / integrandAmplitude) * 28,
                  )}
                  fill="none"
                  stroke={GREEN}
                  strokeWidth="2.2"
                />
                <text x="20" y="182">{domain.low}</text>
                <text x="420" y="182" textAnchor="end">{domain.high} Mc</text>
              </svg>
              <div className="vs-formula">
                T = max<sub>j</sub> ρ<sub>j</sub> |ŝ<sub>j</sub>| / SD<sub>j</sub> ={" "}
                <strong>{domain.statistic.toFixed(3)}</strong>
              </div>
            </div>
          </div>
        </div>
      </details>

      <div className="vs-provenance-bar">
        <div className="vs-links-inline">
          <a href="https://arxiv.org/abs/2604.17144" target="_blank" rel="noreferrer">
            {t("Read Preprint (arXiv:2604.17144)", "阅读论文预印本 (arXiv:2604.17144)")} ↗
          </a>
          <a href="https://github.com/ChaoanLi/FMMT" target="_blank" rel="noreferrer">
            {t("Open-Source Python Package (FMMT)", "开源 Python 工具包 (GitHub)")} ↗
          </a>
          <a href="/presentations/crse-2026-slides.pdf" target="_blank" rel="noreferrer">
            {t("Wharton CRSE 2026 Slides (PDF)", "沃顿 CRSE 2026 口头报告幻灯片")} ↗
          </a>
          <a href="/research/data/validation-pvalues.csv" download>
            {t("Benchmark CSV", "原始检验结果 CSV")} ↓
          </a>
        </div>
        <p className="vs-provenance-text">
          {t(
            "Data & scope: Shear-layer observations from Wang, Chen & Tsui (2009); all FMMT and ND2003 statistics exported directly from reproducible runs. Subdomain decisions use Bonferroni family-wise control at α = 0.05 (S5’s n = 2 points share KRR smoothness with S4; non-rejection in S1/S6 does not certify exact equivalence).",
            "数据与方法边界：剪切层实测数据源自 Wang, Chen & Tsui (2009)，FMMT 与 ND2003 结果均由可复现代码直接导出。子域检验采用 Bonferroni 控制整体误报率 α = 0.05（S5 含 2 个点并受相邻 S4 平滑影响；S1/S6 未拒绝不等于绝对等价证明）。",
          )}
        </p>
      </div>
    </div>
  );
}
