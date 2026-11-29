# Research content and figure provenance

Updated 2026-11-28. The website strictly distinguishes saved empirical research results from conceptual/mathematical illustrations. No synthetic data are ever presented as empirical findings.

## Unified showcase architecture

The `/research` route presents five works in a cohesive, zero-duplication progression linking harmonic analysis foundations to computer model reliability and AI watermark privacy:

1. **Model Validation (FMMT — Flagship case study, `#validation`)**: Compressible shear-layer turbulence benchmark (`data/validation-story.json`, `data/validation-pvalues.csv`), including direct comparison against the saved Neumeyer–Dette (2003) K1/K2 global baseline rows (`p = 0.165`, `0.290`), six Bonferroni-adjusted regional tests, and interactive inspection of the 11 studentized frequency-weighted Fourier scores.
2. **Unified Model Calibration (`#calibration`)**: Interactive four-state Markov cardiac sodium ion-channel workbench (`data/calibration-cardiac.mjs`, verified against `public/research/data/sodium-observations.csv` and `public/research/data/calibration-estimates.csv` to `< 1e-12` RMSE tolerance), pairing response curves $f_s(x,\theta)$ and analytic derivatives $df_s/dx$ with marginal 95% plug-in confidence intervals for `F-L2` and `F-Sobolev` (with `F-RKHS` shown strictly as a numerical point benchmark).
3. **LLM Watermark Linkability (`#watermark`)**: Interactive conceptual studio contrasting authorized key-holder detection, shared-topic false-alarm traps under naive collision counting, and matched reference-collection exchangeability calibration. No unpublished empirical numbers or deployed-system claims are shown.
4. **Anisotropic Fourier Analysis (`#fourier`)**: Live continuous-scale ($k \in [-1, 1]$) canvas evaluation of the exact Gaussian-derivative dilation identity under $A = \operatorname{diag}(2, 4)$, paired with static vector SVGs (`/research/fourier-*.svg`) and links to [Li, Yan & Yang (2024)](https://doi.org/10.1007/s10255-024-1124-5).
5. **Campanato Spaces & Local Oscillation (`#campanato`)**: Multi-scale ($k \in \{-1, 0, 1\}$) and polynomial-degree ($d \in \{0, 1\}$) orthogonal projection showcase using verified SVGs (`/research/campanato-*-*.svg`), `campanato-values.json` local RMS reductions, and 1D cross-section decomposition, linked to [Li, Yan & Yang (2023)](https://doi.org/10.1007/s13324-023-00814-w).

## Verification & reproduction

- Run `npm test` to execute all automated checks (`now-archive.test.mjs`, `research-explainers.test.mjs`, `validation-story.test.mjs`, `calibration-cardiac.test.mjs`).
- Run `npm run build` to sync static research data, bundle the production site, and generate route entrypoints.
- Run `python scripts/research_figures.py` and `python scripts/check_research_figures.py` to regenerate and audit static SVG assets.
