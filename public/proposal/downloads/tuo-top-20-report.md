# Multi-Agency Research Directions & Solicitation Roadmap (20 Priority Concepts from 100 Screened Topics)

**Date:** 2026-12-04  
**Scope:** Texas A&M University · Industrial & Systems Engineering and Statistics  
**Screening Methodology:** 100 multi-agency research concepts across 10 federal solicitations (NSF DMS, CMMI, CISE, SaTC, AFOSR, ONR, ARO, DARPA, DOE ASCR, and NIH), screened across two structured rubrics: (1) solicitation scope, career-stage eligibility, and active-award demarcation (/50) and (2) a 5-axis technical panel rubric covering intellectual merit, Texas A&M HPRC and laboratory readiness, and collaborator fit (/50). The 20 highest-priority directions pair proven calibration/UQ anchors with high-value frontier stretches across agency tracks.

## Key Audit Safeguards Applied During Cross-Validation
- Career-stage & solicitation gates: Dr. Tuo (PhD 2013, tenured Assoc. Prof. Sept 2025) screened out of ineligible NSF CAREER, ONR YIP (PhD >= 2019), NASA STRG ECF, and NSF MCA (requires 3 yrs in rank; ENG/MPS non-participating).
- Archived or closed calls rerouted/cut: MATH-DT (24-559) rerouted to active anytime NSF 26-520; closed FY27 DURIP, closed NSF PFI-TT, archived NSF S&AS, and archived NSF IRES eliminated.
- Departed or conflicted faculty caught: Replaced departed former TAMU faculty (M. Katzfuss -> UW-Madison, L. Xie -> Harvard, P. Mukherjee -> Purdue, P. Hur -> GIST, K. Hara -> Stanford, A. Talebpour -> UIUC, Y. Ding -> Georgia Tech) and conflicted DARPA PM (R. Jafari) with verified active TAMU collaborators.
- Investigator submission caps enforced: Kept at most 1-2 picks in capped calls (NSF Future CoRe 25-543: max 2/yr; NSF SaTC 2.0 25-515: max 2 RES/yr).
- Published-method reuse vs. new result demarcation: Each concept identifies the published method it reuses (e.g. i.i.d. FMMT arXiv:2604.17144v2, static SIKA-GP ICML 2026, BatchEGO Manuf. Lett. 2024, DynaMark arXiv:2508.21797, single-release GP privacy Technometrics 2025, offline fastcpd JSS 2026) and the new theorem or experiment for which support is sought.
- Core foundation + new frontier balance: Diversified flagship and applied tracks beyond pure GP/RKHS comfort zones into controller-constrained program synthesis (P001), privacy-inspection co-design & risk-limiting physical audits (P002), causal cut-order interventions (P008), conditional flow matching (P003), conformal risk control (P039), and representation-equivalent neural operators (P082).

## Selected Top 20 Proposals Across Federal Agencies

### #1 · `P025` · Operator Calibration for Function-Valued and PDE-Driven Computer Experiments
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics / CDS&E)`
- **PI & Co-PI Team:** Rui Tuo (Single-PI, ISEN & STAT)
- **Core Mathematical & AI Methods:** Operator-valued RKHS projected calibration, Sobolev convergence rates under model misspecification, SIKA-GP acceleration
- **Compute & Experimental Platform:** TAMU HPRC ACES neural-operator vs. operator-GP PDE benchmarks
- **Review score:** **94/100** (Reviewer 1: `47/50`, Reviewer 2: `47/50`)
- **Research summary:** Sobolev identifiability and minimax L2 operator calibration for PDE-driven computer experiments and neural operators (FNO/DeepONet) under boundary and constitutive misspecification (reusing SIKA-GP as an existing computational primitive).
- **Remaining concern and mitigation:** Define input forcing excitation distributions and prove operator-norm recovery bounds beyond finite-PCA scalarization.

### #2 · `P023` · Adaptive Failure-Region Discovery and Tolerance-Band Confidence Sequences for Imperfect Computer Models
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Time-uniform tolerance-band confidence sequences under RKHS smoothness, post-selection e-processes over data-chosen regions, sequential active sampling
- **Compute & Experimental Platform:** TAMU HPRC ACES ensembles + multi-input (d > 2) CFD and solid-mechanics validation benchmarks
- **Review score:** **92/100** (Reviewer 1: `48/50`, Reviewer 2: `44/50`)
- **Research summary:** Post-selection e-processes and RKHS-constrained time-uniform tolerance-band confidence sequences when analysts search adaptively for failure regions in multi-input (d > 2) physical simulators.
- **Remaining concern and mitigation:** Keep i.i.d. prespecified-region equality testing (Li, Zhang & Tuo, arXiv:2604.17144v2) and its 1D shear-layer example as completed baseline, centering new theory on data-chosen regions and continuum tolerance bounds ||delta|| <= tau.

### #3 · `P026` · Sample-Optimal Multi-Fidelity Experimental Design Under Non-Nested and Biased Information Sources
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Multi-Level Gaussian Processes, robust minimax budget allocation, conformal bias-detection diagnostics
- **Compute & Experimental Platform:** TAMU HPRC multi-mesh PDE solver suites
- **Review score:** **86/100** (Reviewer 1: `49/50`, Reviewer 2: `37/50`)
- **Research summary:** Sample-optimal experimental allocation across non-nested, locally biased multi-fidelity simulators where standard Kennedy-O'Hagan nested designs waste compute.
- **Remaining concern and mitigation:** State explicit overlap/high-fidelity sampling conditions under which localized low-fidelity bias is learnable at fixed total budget; reuse nested fixed-budget design (G. Chen & R. Tuo, JSPI 2025, DMS-2312173) as baseline.

### #4 · `P057` · Mathematical Foundations of Multi-Rate, Multi-Resolution Digital Twins Under Model Discrepancy
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS CompMath & Stat) + DCL 26-023`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Xianyang Zhang (Co-PI, STAT), Jian Tao (Co-PI, TAMIDS)
- **Core Mathematical & AI Methods:** Continuous-time stochastic PDE Kernel Packets, L2 operator calibration, time-uniform validation bounds
- **Compute & Experimental Platform:** TAMU HPRC ACES multi-scale PDE testbeds
- **Review score:** **89/100** (Reviewer 1: `44/50 (after reroute/upgrade)`, Reviewer 2: `45/50`)
- **Research summary:** Mathematical synchronization, observability, and error propagation for multi-rate digital twins coupling microsecond sensor streams (via SPDE Kernel Packets) with slow PDE updates.
- **Remaining concern and mitigation:** Rerouted from archived MATH-DT (24-559) to active anytime NSF 26-520; isolate a sharp multi-rate observability theorem distinct from P025.

### #5 · `P022` · Multidimensional Kernel Packets: Quasi-Linear Exact Inference for Matérn Fields on Irregular Geometries
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS CompMath & Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Anirban Bhattacharya (Co-PI, STAT), Andrea Bonito (Co-PI, MATH)
- **Core Mathematical & AI Methods:** Compactly supported linear combinations of Matérn kernels, sparse precision factorizations, boundary-PDE Green's functions
- **Compute & Experimental Platform:** TAMU HPRC ACES CPU/GPU nodes + million-point spatial & computer-experiment datasets
- **Review score:** **87/100** (Reviewer 1: `43/50`, Reviewer 2: `44/50`)
- **Research summary:** Multidimensional Kernel Packets via localized finite-element Green's-function stencils for quasi-linear Matérn inference on non-tensor 2D/3D geometries.
- **Remaining concern and mitigation:** Roster updated to replace departed Katzfuss with verified TAMU STAT/MATH collaborators; anchor on one non-tensor geometry with provable exactness and benchmark fill-in against SPDE methods.

### #6 · `P024` · Minimax Theory and Semidefinite Algorithms for Inferential Privacy in Nonparametric Regression
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), David H. Gutman (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** RKHS inferential privacy, rank-deficient semidefinite programming, minimax privacy-utility trade-off rates
- **Compute & Experimental Platform:** TAMU HPRC ACES optimization benchmarks
- **Review score:** **85/100** (Reviewer 1: `46/50`, Reviewer 2: `39/50`)
- **Research summary:** Minimax information-theoretic lower bounds for named protected functionals under prior misspecification and scalable semidefinite mechanisms in nonparametric regression.
- **Remaining concern and mitigation:** Lead with sharp minimax risk rates for protected functionals under misspecified priors, advancing beyond single-release Gaussian-prior SDP obfuscation (Tuo, Chen & Bhattacharya, Technometrics 2025).

### #7 · `P028` · Deconfounding Temporal Overfitting in Nonstationary Spatio-Temporal Functional Comparison
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** DSWE curve comparison, pre-whitened Kernel Packets, wild bootstrap and e-value two-sample tests under strong autocorrelation
- **Compute & Experimental Platform:** Wind-farm, industrial sensor, and environmental monitoring archives on HPRC
- **Review score:** **84/100** (Reviewer 1: `45/50`, Reviewer 2: `39/50`)
- **Research summary:** Dependent two-sample functional inference deconfounding serial autocorrelation and nonstationary covariate drift across multi-asset engineering curves.
- **Remaining concern and mitigation:** Specify what changes relative to existing temporal-overfitting and GP wind-curve papers by withholding contiguous multi-month blocks and whole assets under regime drift.

### #8 · `P030` · Differentially Private and Inferentially Private Online Change-Point Detection in High Dimensions
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Differentially private sequential segmentation, inferential-privacy covariance masking, offline fastcpd oracle benchmark
- **Compute & Experimental Platform:** TAMU HPRC streaming telemetry & syndicated surveillance benchmarks
- **Review score:** **85/100** (Reviewer 1: `43/50`, Reviewer 2: `42/50`)
- **Research summary:** Online high-dimensional change-point detection under simultaneous record-level differential privacy and latent-state inferential privacy under continual release.
- **Remaining concern and mitigation:** Quantify prospective detection delay at matched false-alarm burden, advancing online differentially private detection (Zhang, Krehbiel, Tuo et al., JMLR 2021) while using offline fastcpd (JSS 2026) only as an oracle benchmark.

### #9 · `P001` · Genesis Mission: Kinematic Phase-Space Digital Twins and Controller-Constrained Program Synthesis for Closed-Loop Hybrid Manufacturing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO) + DCL 26-023 (Genesis)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Controller-constrained G-code program synthesis under post-interpolation separation bounds, differentiable look-ahead response operators, nuisance-robust phase bounds [L_A, U_A], 2^(p-r)+center screening
- **Compute & Experimental Platform:** TAMU HPRC ACES (~15,000 requested GH200/H100 GPU-hrs) + Langmuir MR-1 CNC, IMS Haas 5-axis CNC & Optomec LENS MTS 500 (G01->2-axis->arcs->squares/circles & N=36 3-arm hybrid builds), Zygo 3D, thin-pin SkyScan micro-CT
- **Review score:** **85/100** (Reviewer 1: `43/50 (after reroute/upgrade)`, Reviewer 2: `42/50`)
- **Research summary:** Flagship AMDO Candidate A (full 4-page draft written): Combines dual-clock phase-space discrepancy bounds (1 s vs. 2 s) and 2^(p-r)+center screening with controller-constrained G-code program synthesis whenever conventional settings leave rival physical mechanisms collinear.
- **Remaining concern and mitigation:** Benchmarks synthesized diagnostic programs P* against engineer-designed separating moves, BatchEGO (Manuf. Lett. 2024), and axial augmentation across G01->2-axis->arcs->squares/circles and N=36 3-arm sibling builds, reporting cases where axial runs suffice.

### #10 · `P002` · Cyber-Resilient Digital Twins: Privacy-Inspection Co-Design and Risk-Limiting Verification for Distributed Smart Manufacturing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Inspection-priced cross-stage privacy releases W_h, stratified without-replacement risk-limiting physical audits, Horvitz-Thompson inverse-inclusion debiasing, fixed-metric Omega_0^(1/2) lot median
- **Compute & Experimental Platform:** TAMU HPRC ACES conic solvers + Langmuir MR-1, IMS Haas 5-axis CNC & Optomec LENS MTS 500 preform-to-finisher chain (G01->arcs & N=32 blinded builds), CMM/Zygo & thin-pin SkyScan micro-CT
- **Review score:** **82/100** (Reviewer 1: `41/50 (after reroute/upgrade)`, Reviewer 2: `41/50 (after upgrade)`)
- **Research summary:** Flagship AMDO Candidate B (full 4-page draft written): Co-designs per-refresh cross-stage privacy releases W_h with stratified without-replacement risk-limiting physical audits and pooled inverse-inclusion weighting under almost-sure full-transcript secret-covariance floors.
- **Remaining concern and mitigation:** Compares total hold/referral plus CMM/Zygo audit minutes against frozen W_1, sensor-only triage, uniform random auditing, and DynaMark (2025) across G01->arcs and N=32 blinded preforms (8 four-part lots), exhibiting the exact small-lot no-savings regime.

### #11 · `P008` · Causal Cut-Order Intervention Design and Calibrated Residual-Stress Control for Hybrid Manufacturing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Alaa Elwany (Co-PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Randomized cut-order & fixture-release causal treatment-effect estimation, thermomechanical FE control variates, heterogeneous distortion optimization
- **Compute & Experimental Platform:** LPBF / LENS MTS 500 + 5-axis milling + wire-EDM cut-release coupons + Zygo ZeGage 3D profilometry + HPRC FE ensembles
- **Review score:** **85/100** (Reviewer 1: `44/50`, Reviewer 2: `41/50`)
- **Research summary:** Causal treatment-effect estimation of randomized machining cut order and sacrificial fixture-release sequences on post-release warpage, using calibrated thermomechanical finite-element solvers to predict heterogeneous sequence effects.
- **Remaining concern and mitigation:** Compare machining orders selected by calibrated FE alone against orders learned from randomized sibling wire-EDM/milling intervention coupons scored by blinded Zygo ZeGage 3D profilometry.

### #12 · `P003` · Conditional Flow Matching and Functional Stopping Control for Multimodal Wafer Planarization
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Conditional flow matching over terminal spatial wafer maps, randomized stop/continue action-loss estimation, functional calibration
- **Compute & Experimental Platform:** TAMU AggieFab G&P POLI-400L CMP wafer polisher, Bruker DektakPro/Zygo interferometry, HPRC ACES GPUs
- **Review score:** **83/100** (Reviewer 1: `42/50`, Reviewer 2: `41/50`)
- **Research summary:** Conditional flow matching over terminal spatial wafer maps given mid-polish profilometry and randomized stop/continue wafer replicates, paired with functional calibration for semiconductor chemical-mechanical planarization (CMP) at TAMU AggieFab.
- **Remaining concern and mitigation:** Use randomized stop/continue replicates across repeated wafers on AggieFab's G&P POLI-400L CMP ($55/hr) and Bruker DektakPro ($12/hr) to identify action-specific terminal losses, benchmarking flow matching against mixture models and GPs on tail loss and stopping regret.

### #13 · `P005` · Real-Time Kernel-Packet Force-Thermal Twins for Robotic Compliant Grinding and Freeform Finishing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Prabhakar Pagilla (Co-PI, MEEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Linear-time Kernel Packet state-space GP filtering, nonstationary Matérn surface covariance, stochastic predictive control
- **Compute & Experimental Platform:** ABB IRB 4600 / KUKA LBR iiwa robotic finishing cells, 3-axis force/vibration sensors, Zygo ZeGage optical profiler
- **Review score:** **83/100** (Reviewer 1: `41/50`, Reviewer 2: `42/50`)
- **Research summary:** Fast Kernel-Packet force-thermal state-space twins for chatter-free compliant robotic grinding and freeform surface finishing.
- **Remaining concern and mitigation:** Measure end-to-end sensing-to-actuation loop latency on Pagilla's instrumented ABB IRB 4600 / KUKA robotic finishing cells against fixed-schedule passes on held-out curved geometries.

### #14 · `P014` · Registration-Robust Tolerance Equivalence of Crystal-Plasticity Simulators Against Nanoindentation Maps
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI MAMS)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Michael Demkowicz (Co-PI, MSEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Spatial registration-error GP deconvolution, practical tolerance-band equivalence testing across grain boundaries
- **Compute & Experimental Platform:** Hysitron TI-950 automated nanoindentation grids, EBSD orientation mapping, HPRC crystal-plasticity FEM
- **Review score:** **83/100** (Reviewer 1: `44/50`, Reviewer 2: `39/50`)
- **Research summary:** Registration-robust continuum tolerance-band confidence sequences for crystal-plasticity finite-element models near grain boundaries using EBSD and nanoindentation maps.
- **Remaining concern and mitigation:** Impose explicit RKHS smoothness bounds ||delta||_H <= B while deconvolving sub-micron EBSD-to-indenter registration warp across reserved polycrystalline specimens on TAMU's Hysitron TI-950 ($50/hr).

### #15 · `P020` · Identifiable Calibration of Polymer Viscoelasticity Across Processing and Service Time Scales
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI MAMS)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Anastasia Muliana (Co-PI, MEEN)
- **Core Mathematical & AI Methods:** Projected kernel calibration for Prony-series/fractional viscoelastic operators, experimental design across frequency-temperature sweeps
- **Compute & Experimental Platform:** TAMU Soft Matter Facility HAAKE MiniJet Pro, DMA 850, DSC 2500, Instron 6800
- **Review score:** **80/100** (Reviewer 1: `43/50`, Reviewer 2: `37/50`)
- **Research summary:** Identifiable functional calibration of Prony viscoelastic relaxation spectra across time-temperature superposition regimes with honest unresolved-band uncertainty.
- **Remaining concern and mitigation:** Characterize recoverable long-time creep functionals and validate at withheld temperatures and durations in TAMU's Soft Matter Facility (DMA/ARES-G2, $28-$35/hr).

### #16 · `P041` · Inferential Privacy Foundations for Model-Sharing Ecosystems: Defending Digital Twins Against Black-Box Inversion
- **Target Agency & Solicitation:** NSF · `NSF 25-515 (SaTC 2.0 RES)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Chao Tian (Co-PI, ECE), David H. Gutman (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Bayesian & information-theoretic inferential privacy, SDP covariance shaping, adaptive query-budget defenses
- **Compute & Experimental Platform:** TAMU HPRC ACES red-team query-attack simulation testbed
- **Review score:** **86/100** (Reviewer 1: `44/50`, Reviewer 2: `42/50`)
- **Research summary:** Information-theoretic converse bounds and randomized black-box query-budget mechanisms against adaptive multi-query inversion of scientific APIs.
- **Remaining concern and mitigation:** Respects SaTC 2.0's 2-proposal/yr cap; studies randomized per-query API responses and adaptive query stopping in general Gaussian channels, distinct from P002's batch preform-to-finisher enclave.

### #17 · `P039` · Distribution-Free Conformal Risk Control for Simulator-Restart Horizons in Neural Dynamical Rollouts
- **Target Agency & Solicitation:** NSF · `NSF 25-543 (CISE Future CoRe · RI)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Conformal risk control over monotone bounded rollout loss, whole-trajectory exchangeability & shift diagnostics, discrepancy calibration
- **Compute & Experimental Platform:** TAMU HPRC ACES chaotic PDE & turbulence rollout/restart benchmarks
- **Review score:** **81/100** (Reviewer 1: `40/50`, Reviewer 2: `41/50`)
- **Research summary:** Distribution-free conformal risk control selecting the largest autoregressive neural rollout horizon meeting a calibrated expected-loss target over a bounded loss monotone in horizon prior to triggering a high-fidelity PDE solver restart.
- **Remaining concern and mitigation:** Respects Future CoRe's 2-proposal/yr cap; state exchangeability at the whole-trajectory level, compare restart compute cost at matched trajectory risk on independent rollouts, and measure degradation when feedback shifts trajectory distributions.

### #18 · `P070` · Dimension-Free Sparse Additive Deep Gaussian Processes for High-Dimensional PDE Parameter Spaces
- **Target Agency & Solicitation:** AFOSR · `AFOSR Core BAA (FA9550-26-S-0001 · CompMath)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Chao Tian (Co-PI, ECE)
- **Core Mathematical & AI Methods:** Interaction-order sample-complexity bounds, higher-order functional ANOVA Deep GP operators (reusing existing SIKA-GP solver)
- **Compute & Experimental Platform:** TAMU HPRC ACES 100-to-1,000 dimensional stochastic PDE benchmarks
- **Review score:** **86/100** (Reviewer 1: `41/50`, Reviewer 2: `45/50`)
- **Research summary:** Interaction-order sample-complexity bounds and higher-order functional-ANOVA Deep GP operators for 100-to-1,000D stochastic PDE parameter spaces on HPRC ACES.
- **Remaining concern and mitigation:** Lead with minimax dependence on interaction order and active-subspace discovery cost on non-additive shock PDEs, reusing static SIKA-GP (DMS-2312173) strictly as an inner linear-algebra primitive.

### #19 · `P075` · Condition-Based Fleet Engine Maintenance Under Closed-Loop FADEC Compensation
- **Target Agency & Solicitation:** ONR · `ONR Long-Range / Core BAA (N00014-25-S-B001 · Propulsion & Controls)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Closed-loop GP identifiability decomposition, deconfounded sequential change-point attribution
- **Compute & Experimental Platform:** NASA C-MAPSS / naval gas-turbine degradation benchmarks + TAMU rotating-machinery rig + HPRC
- **Review score:** **78/100** (Reviewer 1: `39/50`, Reviewer 2: `39/50`)
- **Research summary:** Closed-loop Gaussian process identifiability and sequential e-detector attribution separating hidden mechanical degradation from active feedback fuel-trim compensation.
- **Remaining concern and mitigation:** Characterize how controller feedback masks open-loop degradation and prove which logged actuator and side-channel streams restore identifiability.

### #20 · `P082` · Representation-Equivalent Neural Operators and Projected Closure Calibration Across Multi-Physics Meshes
- **Target Agency & Solicitation:** DOE · `DOE ASCR Applied Math (DE-FOA-0003665)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Jean Ragusa (Co-PI, NUEN & TAMIDS), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Representation-equivalent neural operators enforcing grid restriction-prolongation commutativity, projected L2 calibration of physical closure parameters
- **Compute & Experimental Platform:** TAMU HPRC ACES + MOOSE/Cardinal open-source multi-physics reactor simulation suites
- **Review score:** **85/100** (Reviewer 1: `41/50`, Reviewer 2: `44/50`)
- **Research summary:** Representation-equivalent neural operators constrained to commute across grid restrictions and prolongations, paired with projected L2 calibration on independent reference data to separate numerical mesh inconsistency from physical closure bias.
- **Remaining concern and mitigation:** Hold out an entire mesh family and physical regime in MOOSE/Cardinal, benchmarking cross-grid inconsistency and closure-functional recovery against multilevel kriging and Richardson extrapolation (distinct from single-PI P025).

