import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Language } from "../types";
import { SITE_DATA } from "../constants";
import { researchStories } from "../data/researchStories";
import { researchOverview } from "../data/researchOverview";
import ValidationCaseStory from "../components/ValidationCaseStory";
import CalibrationLab from "../components/CalibrationLab";
import WatermarkStudio from "../components/WatermarkStudio";
import { FourierExplorer, CampanatoExplorer } from "../components/HarmonicStudio";
import "../research-explainers.css";

export default function ResearchPage({ lang }: { lang: Language }) {
  const en = lang === "en";
  const t = (a: string, b: string) => (en ? a : b);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    let cancelled = false;
    Promise.all(
      Array.from(
        document.querySelectorAll<HTMLImageElement>(
          '.research-detail-page img:not([loading="lazy"])',
        ),
      ).map((image) => image.decode().catch(() => undefined)),
    ).then(() => {
      if (!cancelled) target.scrollIntoView();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const valPub = SITE_DATA.publications.find((p) => p.id === "validation")!;
  const calPub = SITE_DATA.publications.find((p) => p.id === "calibration")!;

  return (
    <div className="site-wrap research-detail-page">
      {/* Compact High-Impact Hero — Gets straight to the flagship visual! */}
      <header className="academic-page-intro research-intro">
        <p className="eyebrow">
          {t(
            "Research · Texas A&M University (Ph.D., Industrial Engineering · Data Science)",
            "学术研究 · 德州农工大学博士生（工业工程 · 数据科学方向）",
          )}
        </p>
        <h1>
          {en ? (
            <>
              Statistical diagnostics for <span>imperfect simulators</span> &amp;{" "}
              <span>AI text</span>
            </>
          ) : (
            <>
              面向<span>不完美物理仿真</span>与 <span>AI 文本</span>的严格统计诊断
            </>
          )}
        </h1>
        <p className="research-lead">
          {t(
            "Advised by Prof. Rui Tuo (and previously trained in harmonic analysis with Prof. Dachun Yang), I build statistical methods with provable guarantees—catching localized simulator errors that classic tests miss, unifying model calibration when curves look identical yet parameters diverge, and testing keyless linkability in LLM watermarks.",
            "师从 Rui Tuo 教授（本科于北京师范大学随杨大春教授从事调和分析研究），我致力于发展兼具严格理论保证与开源可复现性的统计方法：捕捉传统全局检验漏检的局部仿真失效、揭示“拟合曲线重合但物理参数剧变”背后的统一校准机制，并探索 LLM 水印的无密钥隐私关联检验。",
          )}
        </p>

        {/* Fast-Scan Anchor & Credential Bar */}
        <nav className="research-quick-jump" aria-label={t("Jump to section", "快速跳转")}>
          <a href="#validation" className="rq-pill is-primary">
            <strong>01 · {t("Model Validation (FMMT)", "模型验证 FMMT")}</strong>
            <span>{t("Wharton Oral · Technometrics (Rev.)", "沃顿口头报告 · Technometrics 在审")}</span>
          </a>
          <a href="#calibration" className="rq-pill is-primary">
            <strong>02 · {t("Unified Calibration", "统一模型校准")}</strong>
            <span>{t("41% Rate Shift · IISE Trans. (Rev.)", "揭示 41% 参数偏移 · IISE 在审")}</span>
          </a>
          <a href="#watermark" className="rq-pill">
            <strong>03 · {t("LLM Watermark Privacy", "LLM 水印关联")}</strong>
            <span>{t("Ongoing Frontier", "前沿在研")}</span>
          </a>
          <a href="#fourier" className="rq-pill">
            <strong>04–05 · {t("Pure Math Roots", "调和分析基石")}</strong>
            <span>{t("2 First-Author Papers", "2 篇一作已发表")}</span>
          </a>
          <a href="#talks" className="rq-pill">
            <strong>{t("Talks & Slides", "报告幻灯片")} ↓</strong>
          </a>
        </nav>
      </header>

      {/* ====================================================================
          CROWN JEWEL 01: MODEL VALIDATION (FMMT) — ZERO-CLICK ALIGNED SHOWDOWN
          ==================================================================== */}
      <article className="research-study flagship-study" id="validation">
        <header className="study-header">
          <div className="study-meta-bar">
            <span className="study-index-pill is-flagship">
              {t("01 · FLAGSHIP METHODOLOGY", "01 · 核心代表作 · 统计模型验证")}
            </span>
            <span className="study-status-pill">
              {t(
                "Technometrics (Under Review) · Wharton CRSE 2026 Selected Oral",
                "Technometrics 在审 · 入选沃顿商学院 CRSE 2026 口头报告",
              )}
            </span>
          </div>
          <h2 id="validation-case-title">{researchStories.validation.question[lang]}</h2>
          <p className="study-description">
            {t(
              "Look straight down the shared Mach axis below: wind-tunnel measurements visibly depart from the CFD simulator in Mc ∈ [0.5, 1.0], yet two classic Neumeyer–Dette global tests fail to reject (p = 0.165, 0.290). Our Fourier Maximum Modulus Test (FMMT) catches the discrepancy globally (p = 0.0028) and pinpoints the exact failure regime (p = 1.69 × 10⁻⁶).",
              "请直接沿下方对齐的马赫数横轴从上往下看：风洞实测在 Mc ∈ [0.5, 1.0] 明显低于 CFD 仿真，但两种经典 Neumeyer–Dette 全局检验均漏检（p = 0.165, 0.290）且无法定位。我们的 Fourier 最大模检验（FMMT）不仅全局显著检出（p = 0.0028），更一枪锁定核心失效区间（p = 1.69 × 10⁻⁶）。",
            )}
          </p>
        </header>

        <ValidationCaseStory lang={lang} />

        <details className="study-technical">
          <summary>
            {t(
              "Citation, theoretical contribution & my role",
              "展开论文题目、理论贡献与个人分工（导师提出方向，我主导理论证明、代码与实验）",
            )}
          </summary>
          <div className="study-technical-inner">
            <p className="study-paper-title">{valPub.title}</p>
            <p className="research-author-line">{valPub.authors.join(" · ")}</p>
            <p className="research-venue">{valPub.venue}, {valPub.year}</p>
            <div className="study-contrib-cols">
              <div className="study-contribution">
                <h3>{t("Theoretical & practical contribution", "核心学术贡献")}</h3>
                <p>{researchStories.validation.contribution[lang]}</p>
              </div>
              <div className="study-capabilities">
                <h3>{t("My ownership", "我主要负责的工作")}</h3>
                <p>{researchOverview.validation.skills[lang]}</p>
              </div>
            </div>
          </div>
        </details>
      </article>

      {/* ====================================================================
          CROWN JEWEL 02: UNIFIED MODEL CALIBRATION — DRAG-TO-FEEL 41% SHIFT
          ==================================================================== */}
      <article className="research-study flagship-study" id="calibration">
        <header className="study-header">
          <div className="study-meta-bar">
            <span className="study-index-pill is-flagship">
              {t("02 · FLAGSHIP METHODOLOGY", "02 · 核心代表作 · 计算机模型统一校准")}
            </span>
            <span className="study-status-pill">
              {t("IISE Transactions (Under Review)", "IISE Transactions 在审")}
            </span>
          </div>
          <h2>{researchStories.calibration.question[lang]}</h2>
          <p className="study-description">
            {t(
              "When a mechanistic simulator simplifies biology or physics, matching amplitudes alone (L²) vs. matching amplitudes + rates of change (Sobolev W¹) produces curves that look nearly identical—yet shifts inferred cardiac ion-channel transition rate θ₂ by −41% with non-overlapping 95% confidence intervals on θ₁. Our framework unifies L², Sobolev, and RKHS calibration with valid frequentist UQ.",
              "当机理模型简化真实系统时，“只拟合幅值（L²）”与“同时拟合幅值与变化斜率（Sobolev W¹）”得到的电流曲线肉眼几乎重合，但推算出的心脏钠通道转移速率 θ₂ 竟然骤降 41%，且 θ₁ 的 95% 置信区间完全分离！我们用统一的 Hilbert 空间框架定义校准目标并给出可靠的频数派不确定性量化。",
            )}
          </p>
        </header>

        <CalibrationLab lang={lang} />

        <details className="study-technical">
          <summary>
            {t(
              "Citation, theoretical contribution & my role",
              "展开论文题目、理论贡献与个人分工",
            )}
          </summary>
          <div className="study-technical-inner">
            <p className="study-paper-title">{calPub.title}</p>
            <p className="research-author-line">{calPub.authors.join(" · ")}</p>
            <p className="research-venue">{calPub.venue}, {calPub.year}</p>
            <div className="study-contrib-cols">
              <div className="study-contribution">
                <h3>{t("Theoretical & practical contribution", "核心学术贡献")}</h3>
                <p>{researchStories.calibration.contribution[lang]}</p>
              </div>
              <div className="study-capabilities">
                <h3>{t("My ownership", "我主要负责的工作")}</h3>
                <p>{researchOverview.calibration.skills[lang]}</p>
              </div>
            </div>
          </div>
        </details>
      </article>

      {/* ====================================================================
          FRONTIER 03 (15%): KEYLESS LLM WATERMARK LINKABILITY
          ==================================================================== */}
      <article className="research-study compact-study" id="watermark">
        <header className="study-header">
          <div className="study-meta-bar">
            <span className="study-index-pill">
              {t("03 · ONGOING FRONTIER", "03 · 前沿在研 · AI 文本隐私")}
            </span>
            <span className="study-status-pill">
              {t("AI Text Provenance & Statistical Privacy", "生成式 AI 溯源与统计隐私")}
            </span>
          </div>
          <h2>{researchStories.watermark.question[lang]}</h2>
          <p className="study-description">
            {t(
              "Reusing an LLM watermark key leaves subtle cross-collection collisions visible even to an outsider without the secret key—but naive overlap counts trigger false alarms whenever two corpora share a topic. We formulate reference-calibrated exchangeability tests that isolate true key reuse.",
              "复用大语言模型水印密钥会留下外部观察者无需密钥也能捕捉的统计碰撞痕迹；但直接统计词组重叠会把“讨论同一话题”误判为“共享密钥”。我们提出基于同分布匹配参考集与可交换性的校准检验，在严格控误报下识别真实密钥复用。",
            )}
          </p>
        </header>

        <WatermarkStudio lang={lang} />
      </article>

      {/* ====================================================================
          MATHEMATICAL FOUNDATIONS 04 & 05 (15%): SIDE-BY-SIDE PURE MATH DUO
          ==================================================================== */}
      <section
        className="research-study math-foundations-section"
        aria-labelledby="math-foundations-heading"
      >
        <header className="study-header">
          <div className="study-meta-bar">
            <span className="study-index-pill">
              {t(
                "04 & 05 · MATHEMATICAL FOUNDATIONS",
                "04 & 05 · 底层数学硬实力 · 两篇一作纯数学论文",
              )}
            </span>
            <span className="study-status-pill">
              {t("2 First-Author Papers Published (2023, 2024)", "均以第一作者正式发表 (2023, 2024)")}
            </span>
          </div>
          <h2 id="math-foundations-heading">
            {t(
              "Harmonic analysis roots behind our frequency & function-space statistics",
              "为什么我们的统计检验有严格渐近保证：源自调和分析与函数空间理论",
            )}
          </h2>
          <p className="study-description">
            {t(
              "Before turning to computer experiments and AI privacy, I published two first-author papers in anisotropic harmonic analysis—studying how directional scaling transforms frequency spectra and how local polynomial projections isolate multi-scale oscillation.",
              "在进入统计模型验证与 AI 隐私之前，我在北京师范大学以第一作者发表了两篇各向异性调和分析论文——研究多尺度空频对偶几何与局部多项式去趋势振荡，这正是 FMMT 频域检验与 Hilbert/Sobolev 校准背后的数学基因。",
            )}
          </p>
        </header>

        <div className="math-duo-grid">
          <FourierExplorer lang={lang} />
          <CampanatoExplorer lang={lang} />
        </div>
      </section>

      {/* ====================================================================
          TALKS, SLIDES & POSTERS
          ==================================================================== */}
      <section className="academic-events" id="talks" aria-labelledby="talks-title">
        <div className="academic-section-heading">
          <h2 id="talks-title">{t("Talks & posters", "学术报告与海报")}</h2>
        </div>

        <div className="academic-event" id="talk-crse-2026">
          <time dateTime="2026-08-11">{t("Aug 11, 2026", "2026年8月11日")}</time>
          <div>
            <h3>CRSE Workshop · The Wharton School, University of Pennsylvania</h3>
            <p>
              {t(
                "Selected oral presenter · Philadelphia · Workshop: August 11–13, 2026",
                "入选口头报告 · 费城 · Workshop：2026年8月11–13日",
              )}
            </p>
            <p className="academic-talk-title">
              Statistical Validation of Computer Models via Frequency-Domain Methods
            </p>
            <div className="research-row-links">
              <a
                href="/presentations/crse-2026-slides.pdf"
                target="_blank"
                rel="noreferrer"
              >
                {t("View slides (PDF · 16 pages)", "查看幻灯片（PDF · 16页）")} ↗
              </a>
            </div>
          </div>
          <a
            className="presentation-preview"
            href="/presentations/crse-2026-slides.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label={t("Open CRSE Workshop slides PDF", "打开 CRSE Workshop 幻灯片 PDF")}
          >
            <img
              src="/presentations/crse-2026-preview.png"
              alt={t(
                "Title slide of the CRSE Workshop presentation",
                "CRSE Workshop 报告封面",
              )}
              width="1400"
              height="788"
              loading="lazy"
            />
          </a>
        </div>

        <div className="academic-event" id="poster-digital-twin-2026">
          <time dateTime="2026-04-17">{t("Apr 17, 2026", "2026年4月17日")}</time>
          <div>
            <h3>INFORMS · {t("Poster competition", "海报比赛")}</h3>
            <p>{t("Poster presentation", "海报展示")}</p>
            <p className="academic-talk-title">
              Statistical Validation for Digital Twins: Global and Subdomain
              Hypothesis Testing
            </p>
            <div className="research-row-links">
              <a
                href="/presentations/texas-digital-twin-2026-poster.pdf"
                target="_blank"
                rel="noreferrer"
              >
                {t("View poster (PDF)", "查看海报（PDF）")} ↗
              </a>
            </div>
          </div>
          <a
            className="presentation-preview"
            href="/presentations/texas-digital-twin-2026-poster.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label={t("Open research poster PDF", "打开研究海报 PDF")}
          >
            <img
              src="/presentations/texas-digital-twin-2026-preview.png"
              alt={t(
                "Research poster on global and subdomain validation of digital twins",
                "数字孪生全局与子域统计验证研究海报",
              )}
              width="1400"
              height="1260"
              loading="lazy"
            />
          </a>
        </div>
      </section>

      <div className="research-bottom-links">
        <Link to="/resume">{t("Résumé (PDF)", "查看简历（PDF）")} →</Link>
        <Link to="/projects">{t("Open-source software", "查看开源研究软件")} →</Link>
        <a href={`mailto:${SITE_DATA.profile.email}`}>{t("Email me", "邮件联系")} ↗</a>
      </div>
    </div>
  );
}
