import React, { useEffect, useRef, useState } from "react";
import { Language } from "../types";
import { researchImageSizes } from "../data/researchImageSizes";

const CAMPANATO_RMS: Record<string, number> = {
  "-1:0": 0.27469,
  "-1:1": 0.00388,
  "0:0": 0.50782,
  "0:1": 0.03435,
  "1:0": 0.80828,
  "1:1": 0.36768,
};

function divergingColor(val: number, maxAbs: number): [number, number, number] {
  const u = Math.max(-1, Math.min(1, val / maxAbs));
  if (u < 0) {
    const t = -u;
    return [
      Math.round(248 * (1 - t) + 27 * t),
      Math.round(250 * (1 - t) + 79 * t),
      Math.round(252 * (1 - t) + 168 * t),
    ];
  }
  const t = u;
  return [
    Math.round(248 * (1 - t) + 184 * t),
    Math.round(250 * (1 - t) + 50 * t),
    Math.round(252 * (1 - t) + 39 * t),
  ];
}

function sequentialBlue(val: number, maxVal: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, val / maxVal));
  const c = t ** 0.82;
  return [
    Math.round(248 * (1 - c) + 20 * c),
    Math.round(251 * (1 - c) + 74 * c),
    Math.round(255 * (1 - c) + 156 * c),
  ];
}

export function FourierExplorer({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);
  const [k, setK] = useState<number>(0.55);

  const spatialRef = useRef<HTMLCanvasElement | null>(null);
  const freqRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const N = 140;
    const scaleX = 2 ** k;
    const scaleY = 4 ** k;

    const sCanvas = spatialRef.current;
    if (sCanvas) {
      const ctx = sCanvas.getContext("2d");
      if (ctx) {
        const img = ctx.createImageData(N, N);
        const d = img.data;
        let ptr = 0;
        for (let row = 0; row < N; row++) {
          const y = 5 - (10 * row) / (N - 1);
          const v = y / scaleY;
          const v2 = v * v;
          for (let col = 0; col < N; col++) {
            const x = -5 + (10 * col) / (N - 1);
            const u = x / scaleX;
            const z = -2 * Math.PI * u * Math.exp(-Math.PI * (u * u + v2));
            const [r, g, b] = divergingColor(z, 1.55);
            d[ptr++] = r;
            d[ptr++] = g;
            d[ptr++] = b;
            d[ptr++] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
      }
    }

    const fCanvas = freqRef.current;
    if (fCanvas) {
      const ctx = fCanvas.getContext("2d");
      if (ctx) {
        const img = ctx.createImageData(N, N);
        const d = img.data;
        let ptr = 0;
        for (let row = 0; row < N; row++) {
          const xi2 = 2.5 - (5 * row) / (N - 1);
          const b = scaleY * xi2;
          const b2 = b * b;
          for (let col = 0; col < N; col++) {
            const xi1 = -2.5 + (5 * col) / (N - 1);
            const a = scaleX * xi1;
            const mag = 2 * Math.PI * Math.abs(a) * Math.exp(-Math.PI * (a * a + b2));
            const [r, g, bl] = sequentialBlue(mag, 1.55);
            d[ptr++] = r;
            d[ptr++] = g;
            d[ptr++] = bl;
            d[ptr++] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
      }
    }
  }, [k]);

  const stretchX = 2 ** k;
  const stretchY = 4 ** k;
  const spRx = Math.min(92, 0.85 * stretchX * 20);
  const spRy = Math.min(92, 0.85 * stretchY * 20);
  const frRx = Math.min(92, (0.85 / stretchX) * 40);
  const frRy = Math.min(92, (0.85 / stretchY) * 40);

  return (
    <article className="math-duo-card" id="fourier">
      <div className="math-card-top">
        <span className="math-year-pill">
          {t("FIRST-AUTHOR · ACTA MATH. APPL. SIN. (2024)", "一作发表 · 应用数学学报英文版 (2024)")}
        </span>
        <h3>
          {t(
            "Anisotropic Fourier Geometry",
            "各向异性 Hardy 空间与空频对偶几何",
          )}
        </h3>
        <p>
          {t(
            "Proves continuous Fourier representatives and Hardy–Littlewood bounds under directional scaling A = diag(2, 4)—the mathematical root of our frequency-domain tests.",
            "严格证明非均匀矩阵伸缩下广义 Hardy 空间分布的连续 Fourier 代表与不等式——我后续发展频域统计检验的底层数学基石。",
          )}
        </p>
      </div>

      <div className="math-interactive-box">
        <div className="math-slider-row">
          <span>
            {t("Drag scale", "拖动尺度")} <b>k = {k.toFixed(2)}</b>
          </span>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.05"
            value={k}
            aria-label={t("Anisotropic dilation scale k", "各向异性伸缩尺度 k")}
            onChange={(e) => setK(Number(e.target.value))}
          />
          <small>
            ({stretchX.toFixed(1)}×, {stretchY.toFixed(1)}×)
          </small>
        </div>

        <div className="math-mini-canvases">
          <div>
            <div className="hm-canvas-frame">
              <canvas ref={spatialRef} width={140} height={140} />
              <svg viewBox="0 0 200 200" className="hm-overlay-svg" aria-hidden="true">
                <ellipse
                  cx="100"
                  cy="100"
                  rx={spRx}
                  ry={spRy}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                />
              </svg>
            </div>
            <span className="math-mini-cap">
              {t("Space: stretches 4ᵏ vertically", "空间域：纵向 4ᵏ 快速拉伸")}
            </span>
          </div>

          <div>
            <div className="hm-canvas-frame">
              <canvas ref={freqRef} width={140} height={140} />
              <svg viewBox="0 0 200 200" className="hm-overlay-svg" aria-hidden="true">
                <ellipse
                  cx="100"
                  cy="100"
                  rx={frRx}
                  ry={frRy}
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                />
              </svg>
            </div>
            <span className="math-mini-cap">
              {t("Spectrum: squeezes to ridge", "频域谱：对偶压缩成水平锐带")}
            </span>
          </div>
        </div>
      </div>

      <div className="math-card-links">
        <a href="https://doi.org/10.1007/s10255-024-1124-5" target="_blank" rel="noreferrer">
          Springer DOI ↗
        </a>
        <a href="https://arxiv.org/abs/2306.05840" target="_blank" rel="noreferrer">
          arXiv:2306.05840 ↗
        </a>
      </div>
    </article>
  );
}

export function CampanatoExplorer({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);
  const [scale, setScale] = useState<-1 | 0 | 1>(-1);
  const [degree, setDegree] = useState<0 | 1>(1);

  const rms0 = CAMPANATO_RMS[`${scale}:0`];
  const rms1 = CAMPANATO_RMS[`${scale}:1`];
  const dropPct = (((rms0 - rms1) / rms0) * 100).toFixed(1);
  const svgPath = `/research/campanato-${scale}-${degree}.svg`;
  const size = researchImageSizes[svgPath];

  return (
    <article className="math-duo-card" id="campanato">
      <div className="math-card-top">
        <span className="math-year-pill">
          {t("FIRST-AUTHOR · ANAL. MATH. PHYS. (2023)", "一作发表 · Anal. Math. Phys. (2023)")}
        </span>
        <h3>
          {t(
            "Campanato Spaces & Local Oscillation",
            "Campanato 空间与多尺度局部振荡",
          )}
        </h3>
        <p>
          {t(
            "Identifies anisotropic Campanato spaces as Hardy-space duals by projecting out polynomial trends—mirroring how residual extraction isolates local model error.",
            "通过在各向异性球上正交消去局部多项式趋势，建立 Hardy–Campanato 对偶理论——与统计中剥离趋势提取局部偏差一脉相承。",
          )}
        </p>
      </div>

      <div className="math-interactive-box">
        <div className="math-camp-controls">
          <div className="hm-presets" role="group" aria-label="Scale k">
            {([-1, 0, 1] as const).map((kv) => (
              <button
                type="button"
                key={kv}
                aria-pressed={scale === kv}
                onClick={() => setScale(kv)}
              >
                k={kv}
              </button>
            ))}
          </div>
          <div className="hm-presets" role="group" aria-label="Degree d">
            <button
              type="button"
              aria-pressed={degree === 0}
              onClick={() => setDegree(0)}
            >
              d=0 ({t("Mean", "常数")})
            </button>
            <button
              type="button"
              aria-pressed={degree === 1}
              onClick={() => setDegree(1)}
            >
              d=1 ({t("Plane", "线性面")})
            </button>
          </div>
          <strong className="math-rms-pill">
            {t("Trend cut", "去趋势降幅")}: −{dropPct}%
          </strong>
        </div>

        <a
          className="math-camp-img"
          href={svgPath}
          target="_blank"
          rel="noreferrer"
          aria-label="Open full-size Campanato projection figure"
        >
          <img
            src={svgPath}
            alt={t(
              `Function, degree-${degree} polynomial projection, and residual on anisotropic ball at scale k=${scale}`,
              `尺度 k=${scale} 上的原函数、${degree} 次多项式投影与局部振荡残差`,
            )}
            width={Math.round(size.width)}
            height={Math.round(size.height)}
            style={{ aspectRatio: `${size.width} / ${size.height}` }}
          />
        </a>
        <span className="math-mini-cap">
          {t(
            `Active local L² residual = ${CAMPANATO_RMS[`${scale}:${degree}`].toFixed(4)} (click k = −1 vs +1 to compare curvature)`,
            `当前局部 L² 残差 = ${CAMPANATO_RMS[`${scale}:${degree}`].toFixed(4)}（切换 k = −1 与 +1 对比高阶振荡）`,
          )}
        </span>
      </div>

      <div className="math-card-links">
        <a href="https://doi.org/10.1007/s13324-023-00814-w" target="_blank" rel="noreferrer">
          Springer DOI ↗
        </a>
        <a href="https://arxiv.org/abs/2304.12120" target="_blank" rel="noreferrer">
          arXiv:2304.12120 ↗
        </a>
      </div>
    </article>
  );
}
