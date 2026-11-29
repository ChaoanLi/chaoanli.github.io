import React, { useState } from "react";
import { Language } from "../types";

type ScenarioKey = "trap" | "reused";

export default function WatermarkStudio({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);
  const [scenario, setScenario] = useState<ScenarioKey>("trap");

  const refDots =
    scenario === "trap"
      ? [164, 180, 194, 206, 218, 232]
      : [84, 98, 110, 122, 134, 146];
  const targetDot = scenario === "trap" ? 198 : 288;

  return (
    <div className="wm-compact-card">
      <div className="wm-compact-head">
        <span className="wm-badge">
          {t(
            "KEYLESS PRIVACY AUDIT · CONCEPTUAL MECHANISM",
            "无密钥隐私审计 · 核心检验机制示意",
          )}
        </span>
        <div
          className="wm-scenario-tabs"
          role="group"
          aria-label={t("Choose watermark scenario", "选择水印测试情形")}
        >
          <button
            type="button"
            aria-pressed={scenario === "trap"}
            onClick={() => setScenario("trap")}
          >
            {t(
              "Trap: Shared Topic, Different Keys (kA ≠ kB)",
              "陷阱：同主题但不同密钥 (kA ≠ kB)",
            )}
          </button>
          <button
            type="button"
            aria-pressed={scenario === "reused"}
            onClick={() => setScenario("reused")}
          >
            {t(
              "Signal: Reused Key Across Corpora (kA = kB)",
              "信号：跨语料复用同一密钥 (kA = kB)",
            )}
          </button>
        </div>
      </div>

      <div className="wm-comparison-stage">
        <div className="wm-stream-col">
          <div className="wm-doc-pair">
            <div className="wm-doc-card">
              <span className="wm-doc-tag">
                {t("Corpus A", "匿名文本集 A")} ·{" "}
                <code>{scenario === "trap" ? "key = k_A" : "key = k*"}</code>
              </span>
              <p>
                …{" "}
                <mark className="wm-ctx">{t("ocean heat uptake", "海洋热量吸收")}</mark>{" "}
                → <mark className="wm-tok-lang">{t("accelerates", "显著加快")}</mark>
                {scenario === "reused" && (
                  <>
                    {" "}
                    …{" "}
                    <mark className="wm-ctx">
                      {t("under this scenario", "在此设定下")}
                    </mark>{" "}
                    →{" "}
                    <mark className="wm-tok-key">{t("remarkably", "呈现出")}</mark>
                  </>
                )}
              </p>
            </div>

            <div className="wm-doc-card">
              <span className="wm-doc-tag">
                {t("Corpus B", "匿名文本集 B")} ·{" "}
                <code>
                  {scenario === "trap" ? "key = k_B (independent)" : "key = k* (reused)"}
                </code>
              </span>
              <p>
                …{" "}
                <mark className="wm-ctx">{t("ocean heat uptake", "海洋热量吸收")}</mark>{" "}
                → <mark className="wm-tok-lang">{t("accelerates", "显著加快")}</mark>
                {scenario === "reused" && (
                  <>
                    {" "}
                    …{" "}
                    <mark className="wm-ctx">
                      {t("under this scenario", "在此设定下")}
                    </mark>{" "}
                    →{" "}
                    <mark className="wm-tok-key">{t("remarkably", "呈现出")}</mark>
                  </>
                )}
              </p>
            </div>
          </div>

          <p className="wm-stream-caption">
            {scenario === "trap"
              ? t(
                  "Without the secret key, counting repeated (context → next token) pairs gets fooled by shared domain terminology.",
                  "外部观察者没有密钥，若直接统计“上下文→后续词”碰撞次数，极易把同领域常用搭配误判为共享密钥。",
                )
              : t(
                  "A reused key k* biases both corpora toward the same hidden greenlist continuations above natural language habits.",
                  "复用的同一密钥 k* 会在相同上文后把两边推向相同的伪随机绿名单词，叠加出超越语言背景的统计碰撞。",
                )}
          </p>
        </div>

        <div className="wm-verdict-col">
          <svg
            viewBox="0 0 380 164"
            className="wm-null-svg"
            role="img"
            aria-label={t(
              "Naive overlap cutoff versus reference-calibrated exchangeability test",
              "未校准原始碰撞阈值与参考集可交换性校准检验对比",
            )}
          >
            <text x="12" y="22" className="wm-svg-label">
              {t("1. Naive raw collision count", "1. 直接看原始碰撞得分（无校准）")}
            </text>
            <line
              x1="12"
              x2="358"
              y1="40"
              y2="40"
              stroke="#dce2e8"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line x1="146" x2="146" y1="28" y2="52" stroke="#94a3b8" strokeDasharray="3 3" />
            <circle
              cx={targetDot}
              cy="40"
              r="6.8"
              fill={scenario === "trap" ? "#dc2626" : "#18634b"}
            />
            <text
              x={Math.min(350, targetDot)}
              y="22"
              textAnchor="end"
              fill={scenario === "trap" ? "#b91c1c" : "#18634b"}
              fontWeight="700"
              fontSize="11"
            >
              {scenario === "trap"
                ? t("✗ False Alarm!", "✗ 严重误报（假阳性）")
                : t("High raw overlap", "高原始碰撞")}
            </text>

            <text x="12" y="92" className="wm-svg-label">
              {t(
                "2. Our Matched Reference Calibration S(A, B) vs. S(A, Rₘ)",
                "2. 我们的匹配参考集校准：S(A, B) 对比同主题独立密钥集 R₁…Rₘ",
              )}
            </text>
            <line
              x1="12"
              x2="358"
              y1="116"
              y2="116"
              stroke="#dce2e8"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect
              x={refDots[0] - 12}
              y="104"
              width={refDots[refDots.length - 1] - refDots[0] + 24}
              height="24"
              rx="12"
              fill="#dbeafe"
            />
            {refDots.map((cx, i) => (
              <circle key={i} cx={cx} cy="116" r="4.5" fill="#3b82f6" />
            ))}
            <text
              x={(refDots[0] + refDots[refDots.length - 1]) / 2}
              y="144"
              textAnchor="middle"
              className="wm-svg-sub"
            >
              {t("Independent-key reference baseline", "匹配参考集合基准分布")}
            </text>

            <circle
              cx={targetDot}
              cy="116"
              r="7.2"
              fill={scenario === "trap" ? "#1d5fa7" : "#c2410c"}
              stroke="#fff"
              strokeWidth="1.5"
            />
            <text
              x={targetDot}
              y="101"
              textAnchor="middle"
              fill={scenario === "trap" ? "#1d5fa7" : "#c2410c"}
              fontWeight="700"
              fontSize="10.5"
            >
              S(A, B)
            </text>
          </svg>

          <div
            className={`wm-verdict-banner ${scenario === "trap" ? "is-safe" : "is-linked"}`}
          >
            <strong>
              {scenario === "trap"
                ? t(
                    "Controlled: S(A, B) sits inside the matched reference cloud — shared topic is not mistaken for key reuse.",
                    "精准控误报：S(A, B) 落在同主题独立密钥参考分布内部，成功剥离语言背景干扰。",
                  )
                : t(
                    "Detected: S(A, B) exceeds exchangeable independent-key references — valid statistical evidence of key reuse.",
                    "检出关联信号：S(A, B) 显著超越可交换独立密钥参考集，捕获无密钥下的统计印记。",
                  )}
            </strong>
          </div>
        </div>
      </div>

      <p className="wm-compact-foot">
        {t(
          "Ongoing theoretical & experimental research (method schematic; shared keys concern generation configuration rather than human authorship).",
          "在研理论与方法项目（上图为检验机制示意，尚未公开实证实验数值；共享密钥指向生成配置而非人类作者身份）。",
        )}
      </p>
    </div>
  );
}
