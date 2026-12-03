# Cross-Validated Top 20 Federal Grant Proposals for Dr. Rui Tuo (Selected from 100 Audited Concepts)

**Date:** 2026-12-03  
**Investigator Focus:** Dr. Rui Tuo (Associate Professor, ISEN & Courtesy Statistics, Texas A&M University)  
**Validation Workflow:** 100 multi-agency concepts generated across 10 federal funding tracks, then independently cross-validated by (1) OpenAI ChatGPT/Codex CLI (gpt-6.2-astra with live solicitation & eligibility verification) and (2) an independent 5-axis Federal Grant Panel Critic auditing publication lineage, TAMU hardware/HPRC feasibility, departed-faculty traps, and active-grant non-overlap.

## Key Audit Safeguards Applied During Cross-Validation
- Career-stage & solicitation gates: Dr. Tuo (PhD 2013, tenured Assoc. Prof. Sept 2025) screened out of ineligible NSF CAREER, ONR YIP (PhD >= 2019), NASA STRG ECF, and NSF MCA (requires 3 yrs in rank; ENG/MPS non-participating).
- Archived or closed calls rerouted/cut: MATH-DT (24-559) rerouted to active anytime NSF 26-520; closed FY27 DURIP, closed NSF PFI-TT, archived NSF S&AS, and archived NSF IRES eliminated.
- Departed or conflicted faculty caught: Replaced departed former TAMU faculty (M. Katzfuss -> UW-Madison, L. Xie -> Harvard, P. Mukherjee -> Purdue, P. Hur -> GIST, K. Hara -> Stanford, A. Talebpour -> UIUC, Y. Ding -> Georgia Tech) and conflicted DARPA PM (R. Jafari) with verified active TAMU collaborators.
- Investigator submission caps enforced: Kept at most 1-2 picks in capped calls (NSF Future CoRe 25-543: max 2/yr; NSF SaTC 2.0 25-515: max 2 RES/yr).

## Selected Top 20 Proposals Across Federal Agencies

### #1 · `P025` · Operator Calibration for Function-Valued and PDE-Driven Computer Experiments
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics / CDS&E)`
- **PI & Co-PI Team:** Rui Tuo (Single-PI, ISEN & STAT)
- **Core Mathematical & AI Methods:** Operator-valued RKHS projected calibration, Sobolev convergence rates under model misspecification, SIKA-GP acceleration
- **Compute & Experimental Platform:** TAMU HPRC ACES neural-operator vs. operator-GP PDE benchmarks
- **Review score:** **94/100** (Reviewer 1: `47/50`, Reviewer 2: `47/50`)
- **Research summary:** Sobolev identifiability and minimax L2 operator calibration for PDE-driven computer experiments and neural operators (FNO/DeepONet) under boundary and constitutive misspecification.
- **Remaining concern and mitigation:** Define input forcing excitation distributions and prove operator-norm recovery bounds beyond finite-PCA scalarization.

### #2 · `P023` · Sequential and Post-Selection Validation of Imperfect Computer Models
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Subdomain L2 validation, martingale e-processes, selective inference over data-chosen failure regions
- **Compute & Experimental Platform:** TAMU HPRC Grace/ACES simulation testbeds + fluid shear-layer and solid-mechanics validation benchmarks
- **Review score:** **92/100** (Reviewer 1: `48/50`, Reviewer 2: `44/50`)
- **Research summary:** Post-selection and sequential anytime-valid validation of imperfect physical simulators when analysts adaptively search for local failure subdomains.
- **Remaining concern and mitigation:** Compare power directly against honest sample-splitting under adaptive subdomain selection rules, extending Li, Zhang & Tuo (arXiv:2604.17144v2).

### #3 · `P026` · Sample-Optimal Multi-Fidelity Experimental Design Under Non-Nested and Biased Information Sources
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Multi-Level Gaussian Processes, robust minimax budget allocation, conformal bias-detection diagnostics
- **Compute & Experimental Platform:** TAMU HPRC multi-mesh PDE solver suites
- **Review score:** **86/100** (Reviewer 1: `49/50`, Reviewer 2: `37/50`)
- **Research summary:** Sample-optimal experimental allocation across non-nested, locally biased multi-fidelity simulators where standard Kennedy-O'Hagan nested designs waste compute.
- **Remaining concern and mitigation:** State explicit overlap/high-fidelity sampling conditions under which localized low-fidelity bias is learnable at fixed total budget; submit in place of raw seed Project 2.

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
- **Core Mathematical & AI Methods:** Compactly supported linear combinations of Matérn kernels, sparse precision factorizations, boundary-PDE green's functions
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
- **Research summary:** Minimax information-theoretic lower bounds and scalable semidefinite covariance-shaping algorithms for Bayesian inferential privacy in nonparametric regression.
- **Remaining concern and mitigation:** Prove minimax optimality for a protected functional under prior misspecification, going well beyond faster SDP solvers for Technometrics (2026).

### #7 · `P028` · Deconfounding Temporal Overfitting in Nonstationary Spatio-Temporal Functional Comparison
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** DSWE curve comparison, pre-whitened Kernel Packets, wild bootstrap and e-value two-sample tests under strong autocorrelation
- **Compute & Experimental Platform:** Wind-farm, industrial sensor, and environmental monitoring archives on HPRC
- **Review score:** **84/100** (Reviewer 1: `45/50`, Reviewer 2: `39/50`)
- **Research summary:** Deconfounding temporal overfitting and covariate drift in nonstationary spatio-temporal functional curve comparisons across engineering assets.
- **Remaining concern and mitigation:** Withhold contiguous multi-month blocks and whole assets to establish valid Type-I size under joint serial dependence and regime drift.

### #8 · `P030` · Differentially Private and Inferentially Private Online Change-Point Detection in High Dimensions
- **Target Agency & Solicitation:** NSF · `NSF 26-520 (DMS Statistics)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Differentially private sequential segmentation, fastcpd quasi-Newton updates, inferential-privacy covariance masking
- **Compute & Experimental Platform:** TAMU HPRC streaming telemetry & syndicated surveillance benchmarks
- **Review score:** **85/100** (Reviewer 1: `43/50`, Reviewer 2: `42/50`)
- **Research summary:** Online high-dimensional change-point detection under simultaneous record-level differential privacy and latent-state inferential privacy.
- **Remaining concern and mitigation:** Quantify prospective detection delay at matched false-alarm burden under continual observation release, extending Tuo (JMLR 2021) and fastcpd (JSS 2026).

### #9 · `P001` · Generative Spatio-Temporal Digital Twins with Uncertainty Quantification for Closed-Loop Hybrid Manufacturing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO) + DCL 26-023 (Genesis)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Gaussian diffusion priors, Deep GP EOF expansion, SIKA-GP last-layer Bayesian compression, Kernel Packets
- **Compute & Experimental Platform:** TAMU HPRC ACES (GH200/H100 GPUs) + Optomec LENS MTS 500 hybrid DED-CNC, coaxial IR video, AE, Zygo 3D interferometry, SkyScan micro-CT
- **Review score:** **85/100** (Reviewer 1: `43/50 (after reroute/upgrade)`, Reviewer 2: `42/50`)
- **Research summary:** Flagship AMDO Candidate A (full 4-page draft written): HPRC physics-conditioned DGP-diffusion compressed via SIKA-GP & Kernel Packets for millisecond closed-loop DED + CNC hybrid control.
- **Remaining concern and mitigation:** Anchored on Karthikeyan et al. (J. Manuf. Process. 2025) powder-fed 316L DED + hybrid end-milling, paired sibling coupons on Optomec LENS MTS 500 and Haas 5-axis CNC, SkyScan micro-CT, and accurate DMS-2312173 / CNS-2328395 non-overlap.

### #10 · `P002` · Cyber-Resilient and Privacy-Preserving Digital Twins for Distributed Smart Manufacturing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Inferential-privacy GP via semidefinite programming, low-rank subspace projection, Byzantine-robust multi-machine calibration
- **Compute & Experimental Platform:** TAMU HPRC ACES adversarial surrogate training + Optomec LENS MTS 500 & CNC controller twin with AE, 3-axis Kistler force, coaxial IR, micro-CT forensics
- **Review score:** **82/100** (Reviewer 1: `41/50 (after reroute/upgrade)`, Reviewer 2: `41/50 (after upgrade)`)
- **Research summary:** Flagship AMDO Candidate B (full 4-page draft written): Outbound multi-output inferential-privacy twin sharing on HPRC paired with inbound AE/Force/IR side-channel sabotage detection and red/blue-team forensics.
- **Remaining concern and mitigation:** Upgraded with sequential-query composition bounds, active physical micro-watermarking, and a two-machine LENS MTS 500 + standalone CNC OEM-supplier testbed across TAMU facilities.

### #11 · `P008` · Active Learning of Residual-Stress Fields for Distortion-Free Hybrid Additive-Subtractive Part Design
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Alaa Elwany (Co-PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Operator-valued Gaussian processes, L2 calibration of thermomechanical finite-element solvers, sequential fixture/cut design
- **Compute & Experimental Platform:** LPBF / LENS MTS 500 + 5-axis milling + coordinate/optical profilometry + HPRC GPU finite-element ensembles
- **Review score:** **85/100** (Reviewer 1: `44/50`, Reviewer 2: `41/50`)
- **Research summary:** Co-design of additive laser scan strategies, sacrificial supports, and subtractive CNC cut sequences to minimize post-release residual-stress distortion.
- **Remaining concern and mitigation:** Zero external standards framing; validate whether calibrated discrepancy models change fixture/cut-order decisions on TAMU wire-EDM cut-release coupons measured by Zygo ZeGage 3D interferometry.

### #12 · `P003` · Physics-Conditioned Diffusion Surrogates and Functional Sequential Control for Sub-Nanometer Wafer Planarization
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Functional GP hypothesis testing, sparse Deep GP video/field emulation, cost-aware Bayesian experimental design
- **Compute & Experimental Platform:** TAMU AggieFab G&P POLI-400L CMP wafer polisher, Bruker DektakPro/Zygo interferometry, HPRC ACES GPUs
- **Review score:** **83/100** (Reviewer 1: `42/50`, Reviewer 2: `41/50`)
- **Research summary:** Spatial wafer-map GP surrogates and sequential stopping/recipe control for semiconductor chemical-mechanical planarization (CMP) at TAMU AggieFab.
- **Remaining concern and mitigation:** Execute multi-wafer repeatability and held-out stopping trials on AggieFab's verified G&P POLI-400L CMP polisher ($55/hr) and Bruker DektakPro profiler ($12/hr).

### #13 · `P005` · Real-Time Kernel-Packet Force-Thermal Twins for Robotic Compliant Grinding and Freeform Finishing
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI AMDO)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Prabhakar Pagilla (Co-PI, MEEN), Satish Bukkapatnam (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Linear-time Kernel Packet state-space GP filtering, nonstationary Matérn surface covariance, stochastic predictive control
- **Compute & Experimental Platform:** ABB IRB 4600 / KUKA LBR iiwa robotic finishing cells, 3-axis force/vibration sensors, Zygo ZeGage optical profiler
- **Review score:** **83/100** (Reviewer 1: `41/50`, Reviewer 2: `42/50`)
- **Research summary:** Fast Kernel-Packet force-thermal state-space twins for chatter-free compliant robotic grinding and freeform surface finishing.
- **Remaining concern and mitigation:** Measure end-to-end sensing-to-actuation loop latency on Pagilla's instrumented ABB IRB 4600 / KUKA robotic finishing cells against fixed-schedule passes on held-out curved geometries.

### #14 · `P014` · Subdomain Validation of Crystal-Plasticity Simulators Against High-Throughput Nanoindentation Maps
- **Target Agency & Solicitation:** NSF · `NSF 26-515 (CMMI MAMS)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Michael Demkowicz (Co-PI, MSEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Regional RKHS model validation, projected kernel calibration across grain-orientation subdomains
- **Compute & Experimental Platform:** Hysitron TI-950 automated nanoindentation grids, EBSD orientation mapping, HPRC crystal-plasticity FEM
- **Review score:** **83/100** (Reviewer 1: `44/50`, Reviewer 2: `39/50`)
- **Research summary:** Spatial subdomain validation of crystal-plasticity finite-element models near grain boundaries using registered EBSD and high-throughput nanoindentation maps.
- **Remaining concern and mitigation:** Quantify spatial registration uncertainty and reserve independent polycrystalline specimens on TAMU's Hysitron TI-950 TriboIndenter ($50/hr).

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
- **Research summary:** Cumulative information-leakage bounds and adaptive query-budget defenses protecting shared engineering digital-twin APIs against sequential black-box inversion.
- **Remaining concern and mitigation:** Respects SaTC 2.0's 2-proposal/12-month investigator cap and cleanly separates dynamic multi-query composition from static single-release GP obfuscation.

### #17 · `P039` · Distribution-Free Calibration of Multi-Step Autoregressive Rollouts in Neural Dynamical Simulators
- **Target Agency & Solicitation:** NSF · `NSF 25-543 (CISE Future CoRe · RI)`
- **PI & Co-PI Team:** Xianyang Zhang (PI, STAT), Rui Tuo (Co-PI, ISEN)
- **Core Mathematical & AI Methods:** Time-uniform conformal/martingale tubes, GP discrepancy correction over neural rollout horizons
- **Compute & Experimental Platform:** TAMU HPRC ACES chaotic PDE & weather/turbulence rollout benchmarks
- **Review score:** **81/100** (Reviewer 1: `40/50`, Reviewer 2: `41/50`)
- **Research summary:** Simultaneous trajectory-level conformal and martingale calibration with minimal-norm GP discrepancy nudges for long-horizon autoregressive neural PDE rollouts.
- **Remaining concern and mitigation:** Respects Future CoRe's 2-proposal/12-month cap; account explicitly for post-intervention distribution shift once rollout corrections trigger.

### #18 · `P070` · Dimension-Free Sparse Additive Deep Gaussian Processes for High-Dimensional PDE Parameter Spaces
- **Target Agency & Solicitation:** AFOSR · `AFOSR Core BAA (FA9550-26-S-0001 · CompMath)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Chao Tian (Co-PI, ECE)
- **Core Mathematical & AI Methods:** Deep additive kernel learning (AISTATS 2025), functional ANOVA decomposition, SIKA-GP
- **Compute & Experimental Platform:** TAMU HPRC ACES 100-to-1,000 dimensional stochastic PDE benchmarks
- **Review score:** **86/100** (Reviewer 1: `41/50`, Reviewer 2: `45/50`)
- **Research summary:** Hierarchical sparse additive Deep Gaussian Processes and SIKA-GP solvers for 100-to-1,000-dimensional stochastic PDE parameter spaces on HPRC ACES.
- **Remaining concern and mitigation:** State explicit sample-complexity dependence on interaction order and active-subspace discovery cost, and test on a non-additive shock PDE benchmark.

### #19 · `P075` · Condition-Based Fleet Engine Maintenance Under Closed-Loop FADEC Compensation
- **Target Agency & Solicitation:** ONR · `ONR Long-Range / Core BAA (N00014-25-S-B001 · Propulsion & Controls)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Satish Bukkapatnam (Co-PI, ISEN), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Closed-loop GP identifiability decomposition, deconfounded sequential change-point attribution
- **Compute & Experimental Platform:** NASA C-MAPSS / naval gas-turbine degradation benchmarks + TAMU rotating-machinery rig + HPRC
- **Review score:** **78/100** (Reviewer 1: `39/50`, Reviewer 2: `39/50`)
- **Research summary:** Closed-loop Gaussian process identifiability and sequential e-detector attribution separating hidden mechanical degradation from active feedback fuel-trim compensation.
- **Remaining concern and mitigation:** Exhibit two distinct degradation mechanisms indistinguishable in closed-loop output alone and prove which logged actuator/side-channel stream separates them.

### #20 · `P082` · Scalable Multi-Fidelity Operator Calibration and Subdomain Validation for Exascale Multi-Physics Codes
- **Target Agency & Solicitation:** DOE · `DOE ASCR Applied Math (DE-FOA-0003665)`
- **PI & Co-PI Team:** Rui Tuo (PI, ISEN), Jean Ragusa (Co-PI, NUEN & TAMIDS), Xianyang Zhang (Co-PI, STAT)
- **Core Mathematical & AI Methods:** Multi-Level Operator GPs, Projected Kernel Calibration of coupled neutronics-thermal-hydraulics PDEs, SIKA-GP
- **Compute & Experimental Platform:** TAMU HPRC ACES + MOOSE/Cardinal open-source multi-physics reactor simulation suites
- **Review score:** **85/100** (Reviewer 1: `41/50`, Reviewer 2: `44/50`)
- **Research summary:** Multi-fidelity operator calibration separating numerical mesh discretization error from physical closure discrepancy in coupled MOOSE/Cardinal multiphysics codes.
- **Remaining concern and mitigation:** Coordinate with Jean Ragusa's INL/LLNL radiation-transport collaborators when targeting targeted DOE ASCR Applied Math / SciDAC calls, keeping mathematical scope distinct from single-PI P025.

