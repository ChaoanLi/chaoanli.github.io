# First-Principles NSF Proposal Design & Multi-Model Audit Workflow

**Investigator Team:** Profs. Rui Tuo (ISEN), Satish Bukkapatnam (ISEN), and Xianyang Zhang (STAT), Texas A&M University  
**Target Solicitation:** NSF 26-515 (CMMI AMDO) & DCL 26-023 (Genesis Mission)

This document synthesizes the concrete grant-writing frameworks, open-source review workflows, classic proposal books, practitioner playbooks (GitHub, X/Twitter, Reddit), and funded NSF comparator exemplars executed on this proposal package.



## 1. Classic Proposal Books & Readability Rubrics Applied

1. **Joshua Schimel, *Writing Science: How to Write Papers That Get Cited and Proposals That Get Funded* (Oxford Univ. Press)**
   - **Action-driven `OCAR` narrative arc (`Opening -> Challenge -> Action -> Resolution`):** Avoiding generic textbook definitions and dense acronym clusters on Page 1, `D1` opens inside a concrete physical scene any engineering panelist can picture immediately (a 1 mm Inconel 625 thin wall or $35^\circ$ overhang inside the hybrid LENS + CNC chamber, or a contract machine shop querying a shared process twin and receiving a subtle 40 ms G-code edit).
   - **Reverse-Outline Test:** Reading only the first sentence of every paragraph across all 4 pages yields a complete, self-contained logical argument from physical bottleneck to mathematical mechanism to shop-floor proof.

2. **Andrew J. Friedland, Carol L. Folt & Jennifer L. Mercer, *Writing Successful Science Proposals* (Yale Univ. Press, 3rd Ed.)**
   - **Explicit Research Questions (`Q1`–`Q3`) Linked 1-to-1 to Research Aims:** Every aim explicitly answers one stated research question (`Aim 1 -> Q1`, `Aim 2 -> Q2`, `Aim 3 -> Q3`, `Aim 4 -> Cross-Aim Physical Proof`).
   - **Humble Practical Risks & Mitigations:** Confident proposals anticipate real experimental failure modes (infrared emissivity shifts between freshly milled and oxidized tracks, carbide tool thermal shock above $220^\circ\text{C}$, firmware interlocks, and hardware travel bounds during red-team tests) and specify concrete mitigations in `D7`.

3. **Grant Writers' Seminars & Workshops (*The Grant Application Writer's Workbook: NSF Version*)**
   - **Knowledge vs. Engineering Artifact:** Intellectual Merit statements foreground *what generalizable mathematical and physical laws are discovered* (contraction of distilled diffusion priors under PDE boundary misspecification, predictable supermartingale tolerance tests under closed-loop feedback, $T$-query inferential-privacy composition, leverage-clipped federated breakdown bounds) above software engineering deliverables.

4. **Leak et al. (2015, *PLOS ONE*) & Van den Besselaar & Mom (2022) Panel Readability Rubric**
   - Proposals are scored across four human-readability axes: **(1) Clarity of Objectives**, **(2) Compelling Rationale**, **(3) Experimental Proof**, and **(4) Accessible, Non-Flexing Prose** (penalizing gratuitous acronym clusters and superlatives).



## 2. Funded NSF Exemplars Benchmarked Head-to-Head

1. **Hamlington et al. (2019, Funded NSF Collaborative Grant `OCE-1924636`)**
   - *Lesson from their rejected Round 1 vs. funded Round 2:* Methodology-dense first submissions fail when panelists cannot see testable questions, concrete time/scale gaps, and progressive validation.
   - *Applied directly in our drafts:*
     - Concrete physical time/length numbers in `D1` (2--5 s iterative GPU denoising vs. 67 ms for a 15 mm/s laser head crossing a 1 mm wall; 30--80 $\mu\text{m}$ keyhole pores sealed beneath five layers; 5--10 $\mu\text{m}$ SkyScan micro-CT resolution).
     - Every completed result in `D3` ends with an explicit **`Open gap:`** statement separating completed capability from proposed science.
     - Progressive validation in `Aim 4` moving from single-wall unit coupons (Year 1) to multi-feature 316L and Inconel 625 overhangs and enclosed channels (Years 2--3).

2. **Philip Guo (2018, Funded NSF Grant `IIS-1845900`, Annotated)**
   - *Lesson:* Reviewers fund a **"no-surprise PI trajectory"** where prior papers make the team uniquely credible while the new bottleneck clearly requires 3 years of new theory and experiments.
   - *Applied directly in Figure 1 & `D3`:* Both `Figure 1` schematics visually trace `[Completed Foundation (D3)] -> [New Mathematical Engine (Aims 1-3)] -> [Physical Hardware Proof (Aim 4)]`.



## 3. Open-Source GitHub, X/Twitter & Reddit Workflows Executed

1. **Completed-Work Firewall (Chris Blattman Staged X Workflow + `GrantKit` Scope Gate)**
   - Explicitly audited all 2020--2026 papers of Tuo, Bukkapatnam, and Zhang (`Li, Zhang & Tuo 2026 arXiv:2604.17144v2` `FMMT` global & subdomain validation, `Zhao, Tuo & Tian ICML 2026` static `SIKA-GP`, `Tuo, Chen & Bhattacharya Technometrics 2026` single-batch scalar GP privacy, `Galla et al. NeurIPS 2026` offline capsule diffusion, `Karthikeyan et al. 2025` passive DED porosity, `Li & Zhang JSS 2026` offline `fastcpd`).
   - Moved `FMMT` subdomain equality testing **100% into `D3 Preliminary Studies`** across Candidate A, Candidate B, and all Top-20 portfolio entries (`P014`, `P023`, `P082`), replacing them with genuinely open problems flagged in Section 8 of `arXiv:2604.17144v2` (practical engineering tolerance bands $\|\delta\| \le \tau_{\text{tol}}$, endogenous closed-loop covariate shift, spatial registration warp, and post-selection failure-region search).

2. **Section-by-Section Perturbation & Multi-Role Panel Review (`Thorne et al. 2026` + `claesbackman/AI-research-feedback` + `K-Dense-AI/scientific-agent-skills`)**
   - Because section-by-section critique catches nearly twice as many substantive flaws as whole-document review (`0.29` vs. `0.17` in Thorne et al. 2026), each section (`D1`--`D8`) and equation (`Eq. 1`--`3`) was audited independently across:
     - **OpenAI Codex (`gpt-6.2-astra`)** adversarial CMMI/DMS Panel Chair
     - **Independent Hardware & Comparator Panelist Subagent** (manufacturing mechanics, shop-floor realism, and comparator differentiation)
     - **Independent Mathematical, Non-Overlap & `OCAR` Prose Critic Subagent** (matrix dimensions, filtration validity, reverse-outline flow, and zero-AI-smell prose rules)
     - *(Note: Local Claude Code CLI OAuth session had reached its time limit; re-authenticating via `claude auth login` enables running the identical prompt on Claude Opus as an optional fourth engine.)*

3. **Reddit NSF Panelist Consensus (`r/Professors`, `r/AskAcademia`) & Anti-AI Voice Rules**
   - Zero external metrology-standards framing (angel-stage NSF discovery positioning).
   - Zero punctuation dashes, zero synthetic contrast templates, zero decorative subheadings, and sober monochrome/navy IEEE/SIAM vector schematics.
