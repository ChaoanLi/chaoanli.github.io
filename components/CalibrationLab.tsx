import React, { useMemo, useState } from "react";
import { Language } from "../types";
import {
  SODIUM_OBSERVATIONS,
  CALIBRATION_METHODS,
  evalCardiacMarkov,
  buildCardiacGrid,
} from "../data/calibration-cardiac.mjs";
import MathFormula from "./MathFormula";

const PARAM_META = [
  {
    symbol: "θ₁",
    enRole: "Forward activation rate (a)",
    zhRole: "前向激活速率常数 (a)",
    min: 3.4,
    max: 6.0,
    shiftBadgeEn: "Disjoint 95% CIs (0% overlap)",
    shiftBadgeZh: "95% 置信区间完全不重叠",
  },
  {
    symbol: "θ₂",
    enRole: "Coupled transition rate (b)",
    zhRole: "耦合转移速率常数 (b)",
    min: 1.5,
    max: 5.5,
    shiftBadgeEn: "−40.7% shift (4.50 → 2.67)",
    shiftBadgeZh: "参数骤降 −40.7% (4.50 → 2.67)",
  },
  {
    symbol: "θ₃",
    enRole: "Inactivation rate (c)",
    zhRole: "失活转移速率常数 (c)",
    min: 3.2,
    max: 5.1,
    shiftBadgeEn: "+17.3% shift (3.65 → 4.29)",
    shiftBadgeZh: "参数上升 +17.3% (3.65 → 4.29)",
  },
];

const L2 = CALIBRATION_METHODS[0];
const SOBOLEV = CALIBRATION_METHODS[1];
const RKHS = CALIBRATION_METHODS[2];

export default function CalibrationLab({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);

  // Interactive continuum slider alpha in [0, 1]: 0 = Saved L2, 1 = Saved Sobolev W1
  // Default to 1 (Sobolev W1) while showing L2 reference ghost so BOTH endpoints + the 41% gap are visible at zero clicks,
  // AND dragging the slider gives an unforgettable visceral shock!
  const [blend, setBlend] = useState<number>(1);
  const [plotMode, setPlotMode] = useState<"response" | "derivative">("response");
  const [showRkhs, setShowRkhs] = useState<boolean>(false);

  const savedSeries = useMemo(() => buildCardiacGrid(150), []);
  const xs = useMemo(() => savedSeries[0].curve.map((p: any) => p.x), [savedSeries]);

  const currentTheta = useMemo(
    () =>
      [0, 1, 2].map(
        (j) => (1 - blend) * L2.theta[j] + blend * SOBOLEV.theta[j],
      ),
    [blend],
  );

  const liveCurve = useMemo(
    () =>
      xs.map((x: number) => {
        const { y, dy } = evalCardiacMarkov(x, currentTheta);
        return { x, y, dy };
      }),
    [xs, currentTheta],
  );

  const liveRmse = useMemo(() => {
    const sq = SODIUM_OBSERVATIONS.map(
      (obs) => (evalCardiacMarkov(obs.x, currentTheta).y - obs.y) ** 2,
    );
    return Math.sqrt(sq.reduce((a, b) => a + b, 0) / SODIUM_OBSERVATIONS.length);
  }, [currentTheta]);

  const xMin = -1.85;
  const xMax = 3.0;
  const xMap = (v: number) => 54 + ((v - xMin) / (xMax - xMin)) * 414;
  const yMap = (v: number) =>
    plotMode === "response"
      ? 244 - ((v - -0.006) / (0.156 - -0.006)) * 206
      : 144 - (v / 0.14) * 102;

  const yTicks =
    plotMode === "response"
      ? [0.0, 0.05, 0.1, 0.15]
      : [-0.12, -0.06, 0.0, 0.06, 0.12];

  const theta2PctChange = (((currentTheta[1] - L2.theta[1]) / L2.theta[1]) * 100).toFixed(1);

  return (
    <div className="calib-lab">
      <div className="calib-workbench">
        {/* HERO INTERACTIVE SLIDER: DRAG TO FEEL THE 41% SHIFT */}
        <div className="calib-slider-hero">
          <div className="calib-slider-copy">
            <span className="calib-try-pill">
              {t("TRY DRAGGING THIS SLIDER", "拖动滑块亲手感受反差")}
            </span>
            <strong>
              {t(
                "Move from Amplitude-Only (L²) to Amplitude + Slope (Sobolev W¹): watch the left curve barely move while rate θ₂ plunges 41%!",
                "从“仅匹配电流幅值 (L²)”拖向“兼顾激活斜率 (Sobolev W¹)”：左图曲线几乎纹丝不动，右侧物理速率 θ₂ 却骤降 41%！",
              )}
            </strong>
          </div>

          <div className="calib-slider-track-wrap">
            <button
              type="button"
              className={`calib-end-btn ${blend === 0 ? "is-active-l2" : ""}`}
              onClick={() => setBlend(0)}
            >
              <strong>L² ({t("Values Only", "仅幅值")})</strong>
              <span>θ₂ = 4.50</span>
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={blend}
              aria-label={t(
                "Interpolate between saved L2 parameter estimate and saved Sobolev W1 parameter estimate",
                "在保存的 L2 参数估计与 Sobolev W1 参数估计之间连续滑动观察响应与参数反差",
              )}
              onChange={(e) => setBlend(Number(e.target.value))}
              className="calib-hero-range"
            />

            <button
              type="button"
              className={`calib-end-btn ${blend === 1 ? "is-active-w1" : ""}`}
              onClick={() => setBlend(1)}
            >
              <strong>Sobolev W¹ ({t("Values + Slope", "幅值 + 斜率")})</strong>
              <span>θ₂ = 2.67 (−41%)</span>
            </button>
          </div>
        </div>

        {/* Synchronized Dual Panel */}
        <div className="calib-dual-grid">
          {/* Left Panel: 19 Heart-Cell Observations + Stationary-Looking Curve */}
          <figure className="calib-curve-panel">
            <div className="calib-panel-header-row">
              <span>
                {t(
                  "4-STATE CARDIAC Na⁺ CHANNEL · 19 OBSERVATIONS",
                  "四状态心脏钠离子通道 · 19 个实测点",
                )}
              </span>
              <div className="calib-mini-toggles">
                <button
                  type="button"
                  aria-pressed={plotMode === "response"}
                  onClick={() => setPlotMode("response")}
                >
                  {t("Current I(x)", "电流幅值 I(x)")}
                </button>
                <button
                  type="button"
                  aria-pressed={plotMode === "derivative"}
                  onClick={() => setPlotMode("derivative")}
                >
                  {t("Slope dI/dx", "导数斜率 dI/dx")}
                </button>
              </div>
            </div>

            <svg
              viewBox="0 0 484 278"
              role="img"
              aria-label={t(
                "19 cardiac sodium-channel observations and calibrated 4-state Markov curves",
                "19 个心脏钠离子通道观测及四状态 Markov 模型拟合曲线",
              )}
            >
              {yTicks.map((v) => (
                <g key={v}>
                  <line
                    x1="54"
                    x2="468"
                    y1={yMap(v)}
                    y2={yMap(v)}
                    stroke={v === 0 ? "#94a3b8" : "#e5e7eb"}
                    strokeDasharray={v === 0 && plotMode === "derivative" ? "4 4" : undefined}
                  />
                  <text x="46" y={yMap(v) + 4} textAnchor="end">
                    {v.toFixed(2)}
                  </text>
                </g>
              ))}
              {[-1, 0, 1, 2, 3].map((v) => (
                <g key={v}>
                  <line x1={xMap(v)} x2={xMap(v)} y1="30" y2="246" stroke="#f1f5f9" />
                  <text x={xMap(v)} y="264" textAnchor="middle">
                    {v}
                  </text>
                </g>
              ))}

              <text x="54" y="18" className="calib-axis-title">
                {plotMode === "response"
                  ? t("Normalized Na⁺ current · RMSE =", "归一化钠电流 · 当前 RMSE =") +
                    ` ${liveRmse.toFixed(4)}`
                  : t("Kinetic slope dI / d log(t) (penalized by W¹)", "动力学变化率 dI / dx（W¹ 范数额外约束项）")}
              </text>
              <text x="468" y="276" textAnchor="end" className="calib-axis-title">
                x = log(time)
              </text>

              {/* Endpoint Ghost Curves so both L2 and W1 remain visible at 0 clicks */}
              <path
                d={savedSeries[0].curve
                  .map(
                    (p: any, idx: number) =>
                      `${idx ? "L" : "M"}${xMap(p.x).toFixed(2)},${yMap(
                        plotMode === "response" ? p.y : p.dy,
                      ).toFixed(2)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke={L2.color}
                strokeWidth="1.7"
                strokeDasharray="4 4"
                opacity="0.55"
              />
              <path
                d={savedSeries[1].curve
                  .map(
                    (p: any, idx: number) =>
                      `${idx ? "L" : "M"}${xMap(p.x).toFixed(2)},${yMap(
                        plotMode === "response" ? p.y : p.dy,
                      ).toFixed(2)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke={SOBOLEV.color}
                strokeWidth="1.7"
                strokeDasharray="4 4"
                opacity="0.55"
              />

              {showRkhs && (
                <path
                  d={savedSeries[2].curve
                    .map(
                      (p: any, idx: number) =>
                        `${idx ? "L" : "M"}${xMap(p.x).toFixed(2)},${yMap(
                          plotMode === "response" ? p.y : p.dy,
                        ).toFixed(2)}`,
                    )
                    .join(" ")}
                  fill="none"
                  stroke={RKHS.color}
                  strokeWidth="2"
                  strokeDasharray="6 3"
                />
              )}

              {/* Live Active Curve */}
              <path
                d={liveCurve
                  .map(
                    (p: any, idx: number) =>
                      `${idx ? "L" : "M"}${xMap(p.x).toFixed(2)},${yMap(
                        plotMode === "response" ? p.y : p.dy,
                      ).toFixed(2)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke={blend < 0.5 ? L2.color : SOBOLEV.color}
                strokeWidth="3"
              />

              {plotMode === "response" &&
                SODIUM_OBSERVATIONS.map((obs, idx) => (
                  <circle
                    key={idx}
                    cx={xMap(obs.x)}
                    cy={yMap(obs.y)}
                    r="3.8"
                    fill="#1e293b"
                    stroke="#fff"
                    strokeWidth="1"
                  />
                ))}
            </svg>

            <div className="calib-left-footer">
              <div className="vs-legend">
                <span>
                  <i className="vs-line-key" style={{ background: L2.color }} />
                  L² (RMSE 0.0058)
                </span>
                <span>
                  <i className="vs-line-key" style={{ background: SOBOLEV.color }} />
                  Sobolev W¹ (RMSE 0.0087)
                </span>
                <label className="calib-rkhs-check">
                  <input
                    type="checkbox"
                    checked={showRkhs}
                    onChange={(e) => setShowRkhs(e.target.checked)}
                  />
                  {t("+ RKHS benchmark", "+ 显示 RKHS 基准")}
                </label>
              </div>
            </div>
          </figure>

          {/* Right Panel: Live Sweeping Parameter Needle + Disjoint 95% CIs */}
          <div className="calib-ci-panel">
            <div className="calib-panel-header-row">
              <span>
                {t(
                  "INFERRED BIOPHYSICAL RATES & SAVED 95% CIs",
                  "推算出的生物物理速率常数与 95% 置信区间",
                )}
              </span>
              <strong className="calib-live-delta">
                Δθ₂ = {Number(theta2PctChange) > 0 ? "+" : ""}
                {theta2PctChange}%
              </strong>
            </div>

            <div className="calib-forest-list">
              {PARAM_META.map((pm, j) => {
                const scaleX = (val: number) =>
                  ((val - pm.min) / (pm.max - pm.min)) * 100;
                const liveVal = currentTheta[j];
                return (
                  <div className="calib-param-card" key={pm.symbol}>
                    <div className="calib-param-top">
                      <div>
                        <strong>{pm.symbol}</strong>
                        <span>{en ? pm.enRole : pm.zhRole}</span>
                      </div>
                      <em className="calib-shift-badge">
                        {en ? pm.shiftBadgeEn : pm.shiftBadgeZh}
                      </em>
                    </div>

                    <div className="calib-unified-gauge">
                      {/* Saved L2 95% CI band */}
                      <div
                        className="calib-ci-band is-l2"
                        style={{
                          left: `${scaleX(L2.ciLower![j])}%`,
                          width: `${scaleX(L2.ciUpper![j]) - scaleX(L2.ciLower![j])}%`,
                        }}
                        title={`L² 95% CI: [${L2.ciLower![j].toFixed(2)}, ${L2.ciUpper![j].toFixed(2)}]`}
                      />
                      {/* Saved Sobolev W1 95% CI band */}
                      <div
                        className="calib-ci-band is-w1"
                        style={{
                          left: `${scaleX(SOBOLEV.ciLower![j])}%`,
                          width: `${scaleX(SOBOLEV.ciUpper![j]) - scaleX(SOBOLEV.ciLower![j])}%`,
                        }}
                        title={`W¹ 95% CI: [${SOBOLEV.ciLower![j].toFixed(2)}, ${SOBOLEV.ciUpper![j].toFixed(2)}]`}
                      />

                      {/* Endpoint anchors */}
                      <i
                        className="calib-anchor-dot"
                        style={{ left: `${scaleX(L2.theta[j])}%`, borderColor: L2.color }}
                      />
                      <i
                        className="calib-anchor-dot"
                        style={{
                          left: `${scaleX(SOBOLEV.theta[j])}%`,
                          borderColor: SOBOLEV.color,
                        }}
                      />
                      {showRkhs && (
                        <i
                          className="calib-anchor-rkhs"
                          style={{ left: `${scaleX(RKHS.theta[j])}%` }}
                          title={`RKHS: ${RKHS.theta[j].toFixed(2)}`}
                        />
                      )}

                      {/* Live Moving Marker */}
                      <div
                        className="calib-live-needle"
                        style={{
                          left: `${scaleX(liveVal)}%`,
                          background: blend < 0.5 ? L2.color : SOBOLEV.color,
                        }}
                      />
                    </div>

                    <div className="calib-gauge-readouts">
                      <span style={{ color: L2.color }}>
                        L²: <b>{L2.theta[j].toFixed(2)}</b>{" "}
                        <small>
                          [{L2.ciLower![j].toFixed(2)}, {L2.ciUpper![j].toFixed(2)}]
                        </small>
                      </span>
                      <span className="calib-cur-val">
                        {t("Current", "当前")}: <b>{liveVal.toFixed(2)}</b>
                      </span>
                      <span style={{ color: SOBOLEV.color }}>
                        W¹: <b>{SOBOLEV.theta[j].toFixed(2)}</b>{" "}
                        <small>
                          [{SOBOLEV.ciLower![j].toFixed(2)}, {SOBOLEV.ciUpper![j].toFixed(2)}]
                        </small>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="calib-ci-footnote">
              {t(
                "Takeaway: Naive least-squares calibration gives false confidence in one parameter vector. Our framework unifies L², Sobolev W¹, and RKHS targets under one Hilbert-space estimation & plug-in UQ theory.",
                "一针见血的启示：物理模型存在简化偏差时，单一最小二乘校准会带来虚假的参数确定性。我们的框架在统一 Hilbert 空间理论下定义目标参数并给出严格的插入式 95% 置信区间。",
              )}
            </p>
          </div>
        </div>
      </div>

      <details className="calib-more-drawer">
        <summary>
          <span>
            <small>{t("4-STATE MARKOV EQUATION & DATA", "四状态马氏动力学模型与开源数据")}</small>
            {t(
              "View generator matrix A(θ), provenance & downloadable CSVs",
              "展开查看离子通道生成元矩阵 A(θ) 与可复现实验 CSV",
            )}
          </span>
          <b aria-hidden="true">＋</b>
        </summary>
        <div className="calib-more-body">
          <MathFormula
            tex={String.raw`A(\theta)=\begin{pmatrix}-b-c & a & 0 & 0\\ b & -a-b & a & 0\\ 0 & b & -a-b & a\\ 0 & 0 & b & -a\end{pmatrix},\qquad f_s(x,\theta)=\bigl(\exp(e^x A(\theta))\bigr)_{1,4}`}
          />
          <p className="vs-provenance-text" style={{ marginTop: 10 }}>
            {t(
              "Saved estimates and marginal 95% plug-in CIs read from calibration-estimates.csv (slider linearly interpolates between the saved L² and Sobolev W¹ parameter vectors to visualize simulator sensitivity; CIs belong strictly to the two norm-defined targets, and exact-fitting RKHS is a point numerical benchmark).",
              "两端点估计与 95% 插入式置信区间直接读取自论文保存结果 calibration-estimates.csv（滑块在 L² 与 W¹ 两保存参数向量间线性插值以直观呈现模拟器敏感性；置信区间严格对应两类范数目标，RKHS 仅作数值点估计基准）。",
            )}
          </p>
          <div className="vs-links-inline" style={{ marginTop: 10 }}>
            <a
              href="https://doi.org/10.1080/01621459.2024.2340793"
              target="_blank"
              rel="noreferrer"
            >
              {t("Dataset Source (Zhang & Wang 2024)", "实验数据出处 (Zhang & Wang 2024)")} ↗
            </a>
            <a href="/research/data/calibration-estimates.csv" download>
              {t("Parameter Estimates & CIs (CSV)", "校准参数与区间数据 (CSV)")} ↓
            </a>
            <a href="/research/data/sodium-observations.csv" download>
              {t("19 Cardiac Observations (CSV)", "19 个钠通道观测点 (CSV)")} ↓
            </a>
          </div>
        </div>
      </details>
    </div>
  );
}
