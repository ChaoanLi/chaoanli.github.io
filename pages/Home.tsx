import React from "react";
import { Link } from "react-router-dom";
import { Language } from "../types";
import { SITE_DATA } from "../constants";
import { now, formatNowDate } from "../data/now";

export default function Home({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);

  return (
    <div className="site-wrap academic-home">
      <section className="academic-intro">
        <div>
          <p className="eyebrow">Texas A&amp;M University</p>
          <h1>
            Chaoan Li <span>李朝安</span>
          </h1>
          <p className="academic-role">
            {t(
              "Ph.D. student · Industrial Engineering · Data Science",
              "工业工程博士生 · 数据科学方向",
            )}
          </p>
          <p className="academic-bio">
            {t(
              "I develop statistical methods to pinpoint where computer simulators disagree with physical experiments and to calibrate imperfect models with valid uncertainty quantification, advised by Rui Tuo.",
              "我的导师是 Rui Tuo 教授。我研究如何通过统计检验精准定位物理仿真模型偏离真实实验的工况区间，并在模型存在简化近似时建立统一的参数校准与不确定性量化。",
            )}
          </p>
          <p className="academic-secondary">
            {t(
              "Trained in harmonic analysis (2 first-author mathematics papers), I also study keyless linkability in LLM watermarks and build open-source research software.",
              "此前具有调和分析纯数学背景（发表 2 篇第一作者数学论文），目前也研究大语言模型水印的无密钥可关联性隐私问题，并开发服务于科研与教学的开源软件。",
            )}
          </p>
          <div className="academic-links">
            <Link to="/research" className="home-primary-cta">
              {t("Interactive Research Showcase", "交互式代表作展示")} →
            </Link>
            <Link to="/resume">
              {t("Résumé (PDF)", "简历（PDF）")} →
            </Link>
            <a href={`mailto:${SITE_DATA.profile.email}`}>Email ↗</a>
            <a
              href={SITE_DATA.profile.googleScholar}
              target="_blank"
              rel="noreferrer"
            >
              Google Scholar ↗
            </a>
            <a href={SITE_DATA.profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={SITE_DATA.profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <aside className="academic-portrait">
          <img
            src={SITE_DATA.profile.avatarUrl}
            alt={t("Portrait of Chaoan Li", "李朝安的头像")}
            width="240"
            height="240"
            fetchPriority="high"
          />
        </aside>
      </section>

      {/* Selected Research Funnel — Direct visual hooks into /research */}
      <section className="home-research-showcase" aria-labelledby="home-research-heading">
        <div className="academic-section-heading">
          <h2 id="home-research-heading">
            {t("Selected Research", "核心研究与交互展示")}
          </h2>
          <Link to="/research">
            {t("Explore all 5 interactive visuals", "进入完整交互页")} →
          </Link>
        </div>

        <div className="home-showcase-grid">
          <Link to="/research#validation" className="home-showcase-card">
            <span className="hsc-kicker">
              {t(
                "MODEL VALIDATION · WHARTON CRSE 2026 ORAL",
                "模型验证 · 入选沃顿商学院 CRSE 2026 口头报告",
              )}
            </span>
            <strong>
              {t(
                "Pinpointing where a turbulence simulator breaks down",
                "捕捉经典检验漏检的湍流仿真失效区间 (FMMT)",
              )}
            </strong>
            <p>
              {t(
                "Detects global discrepancy (p = 0.0028) missed by classic Neumeyer–Dette tests (p = 0.165, 0.290) and localizes peak breakdown to Mach 0.75–1.00 (p = 1.69e-6).",
                "在两种经典全局检验漏检（p = 0.165, 0.290）的基准案例上显著检出偏差（p = 0.0028），并精准锁定马赫 0.75–1.00 核心失效区。",
              )}
            </p>
            <span className="hsc-cta">
              {t("View 3-track aligned benchmark →", "查看三层同轴对决图 →")}
            </span>
          </Link>

          <Link to="/research#calibration" className="home-showcase-card">
            <span className="hsc-kicker">
              {t(
                "UNIFIED CALIBRATION · IISE TRANSACTIONS (REV.)",
                "统一参数校准 · IISE Transactions 在审",
              )}
            </span>
            <strong>
              {t(
                "Visually identical curves, 41% shift in physical rates",
                "肉眼重合的拟合曲线，背后 41% 的物理速率剧变",
              )}
            </strong>
            <p>
              {t(
                "Unifies L², Sobolev W¹, and RKHS calibration on cardiac ion-channel data—showing why matching slopes moves θ₂ by −41% across disjoint 95% CIs.",
                "在心脏钠离子通道实测数据上统一 L²、Sobolev W¹ 与 RKHS 校准，拖动滑块即可亲眼看到曲线不动而速率参数跳变 41%。",
              )}
            </p>
            <span className="hsc-cta">
              {t("Try interactive parameter slider →", "亲手拖动参数反差滑块 →")}
            </span>
          </Link>

          <Link to="/research#watermark" className="home-showcase-card">
            <span className="hsc-kicker">
              {t(
                "AI PRIVACY & HARMONIC ANALYSIS ROOTS",
                "LLM 水印隐私与调和分析纯数基石",
              )}
            </span>
            <strong>
              {t(
                "Keyless watermark linkability & 2 first-author math papers",
                "无密钥水印关联检验 & 2 篇一作纯数学论文",
              )}
            </strong>
            <p>
              {t(
                "Reference-calibrated statistical testing to separate reused watermark keys from shared topics, built on published theory in Fourier & Campanato spaces.",
                "利用匹配参考集剥离同主题假阳性以检验水印密钥复用；并展示支撑统计理论的空频对偶与局部振荡数学基础。",
              )}
            </p>
            <span className="hsc-cta">
              {t("Explore mechanism & math visuals →", "查看检验机制与空频几何 →")}
            </span>
          </Link>
        </div>
      </section>

      {now.latest && (
        <section className="home-now" aria-labelledby="home-now-title">
          <div className="academic-section-heading">
            <h2 id="home-now-title">nownownow</h2>
            <Link to="/now">{t("Read more", "读近况")} →</Link>
          </div>
          <time dateTime={now.latest.date}>
            {formatNowDate(now.latest.date, lang)}
          </time>
          <p>{now.latest.excerpt[lang]}</p>
        </section>
      )}
    </div>
  );
}
