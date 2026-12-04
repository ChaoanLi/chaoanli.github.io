# Research Concepts and Potential Funding Programs

**Date:** 2026-12-04  
**Scope:** Texas A&M University · Industrial & Systems Engineering and Statistics  
**Selection and Evidence:** We reviewed 100 research concepts organized across ten subject groups and selected 20 development priorities. An initial review assigned numerical scores (/50) to 30 concepts and narrative comments to the remaining 70. A second internal five-criterion rubric (/50) records ratings across all 100 concepts. Missing first-round numerical scores are left unscored (never imputed), and the 20 priorities are ordered by editorial development priority.

## Eligibility, Prior Work, and Solicitation Checks
- Career-stage and notice eligibility: CAREER eligibility depends on rank and tenure status, the FY2027 ONR YIP doctorate cutoff excludes a 2013 doctorate, NSF MCA requires three years at Associate rank in a participating program, and NASA ECF appendices carry separate rules.
- Open versus closed solicitations (checked December 4, 2026): Archived NSF MATH-DT (24-559) is replaced by active NSF 26-520 for P057 (using the Genesis Mission prefix only if addressing DCL 26-023), while closed FY2027 DURIP (Nov 6, 2026), closed NSF PFI, archived S&AS, and archived IRES are excluded.
- Rolling submission limits: NSF CISE Future CoRe (25-543) limits each PI, co-PI, or senior/key person to two submissions across covered programs in a consecutive 12-month period, and NSF SaTC 2.0 (25-515) permits up to two RES proposals per 12-month period. P039 and P041 are development alternatives subject to each investigator's submission history.
- Collaborator affiliations and open roles: Departed faculty (including M. Katzfuss, L. Xie, P. Mukherjee, P. Hur, K. Hara, A. Talebpour, Y. Ding, and MBZUAI's D. Song) are removed, departmental homes are verified (C. Lee in Mechanical Engineering), and all unconfirmed grant roles and equipment bookings are marked as proposed.
- Prior results versus proposed extensions: Published studies and preprints (global and prespecified-region FMMT arXiv:2604.17144v2, static SIKA-GP ICML 2026, 1D and structured Kernel Packets JMLR 2022, BatchEGO Manuf. Lett. 2024, DynaMark IEEE TASE 2026 / arXiv:2508.21797, text watermark segmentation and detection NeurIPS 2024 / AISTATS 2025, single-release GP privacy Technometrics 2026, online private change detection JMLR 2021, and retrospective fastcpd JSS 2026) serve as baselines, and a concept advances only when it specifies a testable new question.

## Development Priorities (20 Selected Concepts)

### Priority 1 · P025 · Identifying Constitutive Closure Functions From PDE Experiments
- **Program:** NSF · NSF 26-520 (DMS Statistics / CDS&E)
- **Proposed team:** Rui Tuo (proposed Single-PI, ISEN & STAT)
- **Prior work and methods:** Project closure operators onto an identifiable function space, characterize which observed forcings excite each component, and quantify numerical error from fitting the operator.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES neural-operator and PDE simulation suites
- **Recorded ratings:** First review: 47/50 | Second rubric: 47/50
- **New question:** Two closure functions can agree on all observed forcing inputs. We will characterize which perturbations of the closure can be distinguished under a specified forcing distribution, then bound the estimation error on that class. We will compare a finite-basis calibration with operator estimation under the same observations and noise.
- **Decisive comparison and scope:** Specify domain, smoothness, forward map, null space, and loss. Treat FNO and DeepONet as candidate forward surrogates and reuse SIKA-GP (ICML 2026) only where computation requires it. Selected #1 as the cleanest single-PI mathematical advance.

### Priority 2 · P023 · Testing Simulator Error in Regions Selected From Residual Data
- **Program:** NSF · NSF 26-520 (DMS Statistics)
- **Proposed team:** Xianyang Zhang (proposed PI, STAT), Rui Tuo (proposed Co-PI, ISEN)
- **Prior work and methods:** Construct sequential tolerance tests for regions chosen after inspecting residuals and calibrate the error probability under the stated selection and stopping rule.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES ensembles and multi-input (d > 2) fluid and solid-mechanics validation benchmarks
- **Recorded ratings:** First review: 48/50 | Second rubric: 44/50
- **New question:** After inspecting residuals, an analyst selects a region in which to test a prespecified engineering tolerance. We will bound the probability of falsely declaring a tolerance violation at any permitted analysis time and compare detection power with sample splitting.
- **Decisive comparison and scope:** Specify the selection filtration, whether fresh runs confirm the selected region or reuse is proved valid, and continuum discretization error beyond global and prespecified-region FMMT (arXiv:2604.17144v2).

### Priority 3 · P026 · Allocating Simulation Runs When Low-Fidelity Bias Varies Across Inputs
- **Program:** NSF · NSF 26-520 (DMS Statistics)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Estimate localized simulator bias from high-fidelity observations and allocate the remaining budget according to the expected reduction in error for the target.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES multi-solver fluid and solid-mechanics suites
- **Recorded ratings:** First review: 49/50 | Second rubric: 37/50
- **New question:** For a specified high-fidelity mean under an input distribution, we will estimate the value of an additional low- or high-fidelity run in each region. We will derive allocations under explicit overlap, bias, and cost assumptions and compare mean squared error with nested and high-fidelity-only designs at the same cost.
- **Decisive comparison and scope:** State how high-fidelity sampling keeps local bias estimable and propagate any bias-screening error into the allocation bound relative to fixed-budget nested design (JSPI 2025).

### Priority 4 · P057 · Observability of Fast and Slow States From Asynchronous Measurements
- **Program:** NSF · NSF 26-520 (DMS CompMath & Statistics)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT), Jian Tao (proposed Co-PI, TAMIDS)
- **Prior work and methods:** Model asynchronous observations of a fast–slow system and derive observability and discrepancy bounds for specified sampling schedules.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES multi-scale coupled fast-slow PDE simulation suites
- **Recorded ratings:** First review: 36/50 (revised-route scenario 44/50) | Second rubric: 45/50
- **New question:** For a fast-slow dynamical system with specified observation operators, we will determine which states can be distinguished at the available sampling times. We will relate filtering error to sensor timing, observation noise, and delayed solver output.
- **Decisive comparison and scope:** Proposed DMS submission under NSF 26-520 (rerouted from archived MATH-DT). State PDE truncation dependence explicitly and add the Genesis Mission prefix only if an AI-driven experiment addresses DCL 26-023.

### Priority 5 · P022 · Localized Matérn Approximations on Irregular Meshes
- **Program:** NSF · NSF 26-520 (DMS CompMath & Statistics)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Anirban Bhattacharya (proposed Co-PI, STAT), Andrea Bonito (proposed Co-PI, MATH)
- **Prior work and methods:** Construct finite-element approximations to the Matérn Green function on irregular meshes and quantify how localization changes approximation error, conditioning and factor fill.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES CPU/GPU nodes and million-point unstructured spatial and PDE domains
- **Recorded ratings:** First review: 43/50 | Second rubric: 44/50
- **New question:** Starting with one non-tensor two-dimensional mesh family, we will determine when localized combinations exist and bound the approximation error when their support is truncated. At equal prediction error, we will compare conditioning, factorization time, and fill for a specified ordering with an SPDE discretization.
- **Decisive comparison and scope:** Define boundary conditions and mesh regularity on 2D domains first, treating 3D and million-site problems as scaling targets beyond structured Kernel Packets (JMLR 2022).

### Priority 6 · P024 · Prediction Loss Under Uncertainty About the Observer's Prior
- **Program:** NSF · NSF 26-520 (DMS Statistics)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), David H. Gutman (proposed Co-PI, ISEN)
- **Prior work and methods:** Use information-theoretic lower bounds to benchmark the utility loss of low-rank disclosure mechanisms when observer priors vary within a specified class.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES large-scale conic optimization benchmarks
- **Recorded ratings:** First review: 46/50 | Second rubric: 39/50
- **New question:** For a specified protected functional and class of observer priors, we will seek lower bounds on attainable prediction loss and construct a feasible release for comparison. We will measure the additional loss and constraint violations introduced by the low-rank solver against small, directly solved instances.
- **Decisive comparison and scope:** Keep upper and lower bounds separate unless proved matching, advancing beyond single-release Gaussian-prior GP privacy (Technometrics 2026).

### Priority 7 · P028 · Equivalence of Engineering Response Curves Under Covariate Shift
- **Program:** NSF · NSF 26-520 (DMS Statistics)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Estimate response curves on common covariate support and use block-based inference to test equivalence under serial dependence.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): Multi-year wind-turbine, industrial machinery, and environmental telemetry archives on HPRC
- **Recorded ratings:** First review: 45/50 | Second rubric: 39/50
- **New question:** On the common range of operating conditions, we will standardize the before- and after-maintenance curves to the same covariate distribution and test whether their difference stays within an engineering margin. We will derive uncertainty bounds under a stated serial dependence model and evaluate them on withheld periods and machines.
- **Decisive comparison and scope:** Specify both nuisance models if retaining double robustness and distinguish cross-machine transport from causal maintenance attribution.

### Priority 8 · P030 · Private Online Change Detection With a Protected Operating State
- **Program:** NSF · NSF 26-520 (DMS Statistics)
- **Proposed team:** Xianyang Zhang (proposed PI, STAT), Rui Tuo (proposed Co-PI, ISEN)
- **Prior work and methods:** Protect cumulative record releases with a binary tree, model inference about a specified operating state across releases, and analyze detection delay at fixed false-alarm rates.
- **Proposed data and facilities:** Proposed TAMU HPRC benchmarks on streaming multivariate records (comparing prospective alarms against an online nonprivate detector and retrospective segmentation by fastcpd)
- **Recorded ratings:** First review: 43/50 | Second rubric: 42/50
- **New question:** We will specify which records are adjacent, which latent state is protected, and which change the monitor may announce. Under these constraints we will bound detection delay at a specified false-alarm level and compare prospective alarms with a private online detector and a nonprivate online detector.
- **Decisive comparison and scope:** Compare prospective delay against online private change detection (JMLR 2021), using retrospective nonprivate segmentation by fastcpd (JSS 2026) only for offline comparison.

### Priority 9 · P001 · Genesis Mission: Designing Diagnostic Toolpaths for Digital Twins in Hybrid Manufacturing
- **Program:** NSF · NSF 26-515 (CMMI AMDO) + DCL 26-023 (Genesis)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Satish Bukkapatnam (proposed Co-PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Calibrate the controller’s response to upcoming moves, bound phase error across each path, and search permitted G-code commands for moves whose predicted errors remain distinguishable after accounting for sensor covariance.
- **Proposed data and facilities:** Proposed ACCESS allocation on TAMU HPRC ACES (~15,000 requested GPU-hrs), instrumented Langmuir MR-1 CNC, IMS Haas five-axis CNC, Optomec LENS MTS 500 (planned progression from linear G01 moves to arcs, followed by 12 matched sets of three builds), Zygo 3D interferometry, SkyScan 1272 micro-CT of thin pin specimens
- **Recorded ratings:** First review: unscored (redesigned brief) | Second rubric: 44/50
- **New question:** AMDO Candidate A (4-page brief complete): Servo lag and cutting deflection can give similar residuals on a constant-feed path. When the available moves cannot distinguish them, we will search controller-compatible programs and compare the most informative feasible move with an engineer's diagnostic stroke, axial follow-up, and BatchEGO at equal machine time, retesting the selected correction on independent runs.
- **Decisive comparison and scope:** Requires a positive lower bound on conditional response distance on the new program itself, allows unresolved contrasts, and evaluates hybrid compensation on 12 matched sets of three 316L or Inconel 625 builds.

### Priority 10 · P002 · Sharing Digital Twin Predictions for Lot Inspection in Distributed Manufacturing
- **Program:** NSF · NSF 26-515 (CMMI AMDO)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Satish Bukkapatnam (proposed Co-PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Constrain posterior uncertainty about specified shop settings after all disclosures. Select inspections by stratified sampling without replacement and estimate lot changes using a geometric median weighted by inverse inclusion probability.
- **Proposed data and facilities:** Proposed ACCESS allocation on TAMU HPRC ACES, instrumented Langmuir MR-1 CNC, IMS Haas five-axis CNC, Optomec LENS MTS 500 (planned lots with linear and circular moves and 32 blinded 316L or IN625 preforms across eight four-part lots), CMM and Zygo metrology, SkyScan 1272 micro-CT of thin pin specimens
- **Recorded ratings:** First review: unscored (redesigned brief) | Second rubric: 42/50
- **New question:** AMDO Candidate B (4-page brief complete): We will choose the release policy and inspection plan to minimize expected hold and inspection costs subject to a lower bound on posterior covariance for specified recipe quantities. For a locked lot and a validated dimensional reference, we will control the chance of accepting a lot with at least k nonconforming parts.
- **Decisive comparison and scope:** Measures hold and CMM/Zygo minutes on eight four-part physical lots (determining when a four-part census is required) and uses larger multi-part CNC lots and 12 simulated contributor batches to study partial-inspection workload and equal-weight median updates.

### Priority 11 · P008 · How the Order of Machining and Fixture Release Affects Distortion
- **Program:** NSF · NSF 26-515 (CMMI AMDO)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Alaa Elwany (proposed Co-PI, ISEN), Satish Bukkapatnam (proposed Co-PI, ISEN)
- **Prior work and methods:** Randomize machining and fixture-release sequences within sibling parts and use calibrated thermomechanical predictions as control variates for the estimated sequence effects.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): LPBF and Optomec LENS MTS 500 coupons, five-axis milling, wire-EDM release fixtures, Zygo ZeGage 3D profilometry, HPRC finite-element ensembles
- **Recorded ratings:** First review: 44/50 | Second rubric: 41/50
- **New question:** Randomizing the order of cuts and fixture release within matched parts lets us estimate differences in final deflection at named datum points. At the same experimental budget we will compare the best sequences among those tested with the sequence chosen by a thermomechanical model.
- **Decisive comparison and scope:** Specify replicate parts per cut sequence, initial residual-stress characterization, and valid regression adjustment when using finite-element predictions as control variates.

### Priority 12 · P003 · Choosing When to Stop Wafer Polishing From an Intermediate Profile
- **Program:** NSF · NSF 26-515 (CMMI AMDO)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Satish Bukkapatnam (proposed Co-PI, ISEN)
- **Prior work and methods:** Calibrate mid-polish surface profiles and fit a conditional flow model for terminal wafer thickness under randomized stop and continue decisions.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU AggieFab G&P POLI-400L CMP wafer polisher, Bruker DektakPro and Zygo interferometry, HPRC ACES GPUs
- **Recorded ratings:** First review: 42/50 | Second rubric: 41/50
- **New question:** Within comparable batches, we will randomize whether polishing stops or continues at a prespecified inspection time and estimate the distribution of final thickness profiles. We will compare conditional flow matching with a Gaussian mixture and kriging using the same held-out wafers and the same loss for overpolishing.
- **Decisive comparison and scope:** Test whether mid-polish interruption alters removal and power the comparison by independent wafers and pad states at AggieFab ($55/hr CMP and $12/hr profiler internal TAMU rates, subject to booking).

### Priority 13 · P005 · Force Estimation for Stable Robotic Grinding Under Uncertain Contact
- **Program:** NSF · NSF 26-515 (CMMI AMDO)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Prabhakar Pagilla (proposed Co-PI, MEEN), Satish Bukkapatnam (proposed Co-PI, ISEN)
- **Prior work and methods:** Use a fixed-order Matérn filter to estimate contact forces, then use its error bound to determine when the impedance controller can satisfy a passivity condition.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): ABB IRB 4600 and KUKA LBR iiwa robotic finishing cells, three-axis force and vibration sensors, Zygo ZeGage optical profiler
- **Recorded ratings:** First review: 41/50 | Second rubric: 42/50
- **New question:** We will derive a passivity condition for the sampled controller under bounded force-estimation error, delay, and actuator limits. On curved coupons, we will compare force oscillation, excess removal, and measured end-to-end latency with fixed impedance.
- **Decisive comparison and scope:** Verify real-time force-command interfaces and grinding instrumentation on each named robot cell. The new contribution is the force-error passivity condition beyond standard energy-tank control.

### Priority 14 · P014 · Testing Crystal-Plasticity Predictions When Hardness and Orientation Maps Are Misaligned
- **Program:** NSF · NSF 26-515 (CMMI MAMS)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Michael Demkowicz (proposed Co-PI, MSEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Register orientation and hardness measurements using independent landmarks, then carry uncertainty in registration into a test of the model’s error tolerance.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): Hysitron TI-950 automated nanoindenter, EBSD orientation mapping, HPRC crystal-plasticity finite-element suites
- **Recorded ratings:** First review: 44/50 | Second rubric: 39/50
- **New question:** We will estimate the registration error from independent landmarks and propagate that error into a tolerance test near grain boundaries. On independent specimens, we will compare residual hardness differences under fixed and estimated registration.
- **Decisive comparison and scope:** Specify the spatial reference frame, allowable warps, and independent polycrystalline specimens on TAMU's Hysitron TI-950 ($50/hr internal rate), using prespecified-region FMMT as a baseline.

### Priority 15 · P020 · What Short Dynamic Tests Reveal About Long-Term Polymer Creep
- **Program:** NSF · NSF 26-515 (CMMI MAMS)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Anastasia Muliana (proposed Co-PI, MEEN)
- **Prior work and methods:** Estimate relaxation spectra compatible with frequency-sweep data and use their range to identify which creep functionals additional measurements would resolve.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU Soft Matter Facility DMA 850, ARES-G2 rheometer, DSC 2500, Instron 6800, HPRC
- **Recorded ratings:** First review: 43/50 | Second rubric: 37/50
- **New question:** For spectra consistent with a specified response model, measurement error, and the available frequency range, we will bound creep at nominated times and temperatures. Long-duration tests withheld from fitting will assess the bounds and the assumed temperature shift law.
- **Decisive comparison and scope:** State justified positivity or shape constraints on the relaxation spectrum and record ranges of relaxation times that the measured frequencies cannot distinguish.

### Priority 16 · P041 · Protecting Model Parameters Across Repeated Queries to an Engineering Simulator
- **Program:** NSF · NSF 25-515 (SaTC 2.0 RES)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Chao Tian (proposed Co-PI, ECE), David H. Gutman (proposed Co-PI, ISEN)
- **Prior work and methods:** For a specified observation budget, bound information in the full query history and compare its utility with a stateful release rule.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES adaptive black-box model-inversion testbed
- **Recorded ratings:** First review: 44/50 | Second rubric: 42/50
- **New question:** For a fixed secret, prior, query budget, and stopping rule, we will bound inference from the joint transcript and measure the prediction loss of a release rule that respects this bound.
- **Decisive comparison and scope:** Development alternative subject to SaTC 2.0's cap of two RES proposals per 12-month period. Include the required SaTC title prefix at submission and keep scope distinct from P002's physical lot inspection.

### Priority 17 · P039 · Choosing a Simulator Restart Time Under a Trajectory Risk Constraint
- **Program:** NSF · NSF 25-543 (CISE Future CoRe · RI)
- **Proposed team:** Xianyang Zhang (proposed PI, STAT), Rui Tuo (proposed Co-PI, ISEN)
- **Prior work and methods:** Calibrate a trajectory-level loss across rollout lengths and adjust for restart-induced shifts only when the sampling law or density ratio is identified.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES chaotic PDE and turbulent rollout-restart benchmarks
- **Recorded ratings:** First review: 40/50 | Second rubric: 41/50
- **New question:** We will calibrate rollout length on independently sampled trajectories using a bounded loss that is monotone in the proposed horizon. We will measure expected loss and solver cost on held-out trajectories, and quantify how either changes under the restart policy.
- **Decisive comparison and scope:** Development alternative subject to Future CoRe's cap of two submissions per 12-month period across covered programs. State density-ratio assumptions explicitly if weighting post-restart shifts.

### Priority 18 · P070 · The Cost of Finding Influential Parameter Interactions in Stochastic PDEs
- **Program:** AFOSR · AFOSR Core BAA (FA9550-26-S-0001 · CompMath)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Chao Tian (proposed Co-PI, ECE)
- **Prior work and methods:** Estimate active interactions with a functional ANOVA representation, bound the samples needed to discover them, and use SIKA-GP for numerical approximation.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES 100-to-1,000-dimensional shock and transport stochastic PDE suites
- **Recorded ratings:** First review: 41/50 | Second rubric: 45/50
- **New question:** For a sparse interaction model, we will seek upper and lower bounds on the number of simulations required to detect an interaction of specified size in noise. We will test these bounds on transport and shock examples as the number of random inputs, signal strength, and interaction order vary.
- **Decisive comparison and scope:** Fix the input measure defining functional ANOVA and separate interaction-discovery sample cost from the existing SIKA-GP solver.

### Priority 19 · P075 · Distinguishing Machinery Faults When Feedback Masks Degradation
- **Program:** ONR · ONR Long-Range BAA (N00014-25-S-B001 · Propulsion & Controls)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Satish Bukkapatnam (proposed Co-PI, ISEN), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Test identifiability using paired degradation models under the same feedback law and compare acoustic and independently justified instrumental measurements.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): Closed-loop gas-turbine simulators, TAMU rotating-machinery acoustic/vibration rig, HPRC
- **Recorded ratings:** First review: 39/50 | Second rubric: 39/50
- **New question:** We will exhibit two faults with the same controlled output, identify a recorded excitation with defensible relevance and exclusion conditions, and test whether it distinguishes the faults in labeled simulations. On the rotating-machinery rig we will test the particular fault and sensor relation that the rig can reproduce.
- **Decisive comparison and scope:** Selected over higher-rated oceanography reserves because rotating-machinery experiments can run locally. Confirm active ONR notice window (extended through Dec 31, 2026) and do not claim fleet fuel-trim verification from rig runs.

### Priority 20 · P082 · Calibrating Closure Parameters Across Numerical Meshes
- **Program:** DOE · DOE ASCR Applied Math (DE-FOA-0003665)
- **Proposed team:** Rui Tuo (proposed PI, ISEN), Jean Ragusa (proposed Co-PI, NUEN & TAMIDS), Xianyang Zhang (proposed Co-PI, STAT)
- **Prior work and methods:** Constrain approximate agreement between mesh transfers and operator predictions and measure the resulting change in projected closure estimates.
- **Proposed data and facilities:** Proposed resources (access and allocations to confirm): TAMU HPRC ACES and open-source MOOSE/Cardinal coupled neutronics-thermal-hydraulics benchmarks
- **Recorded ratings:** First review: 41/50 | Second rubric: 44/50
- **New question:** We will estimate how the closure parameter changes under mesh refinement and bound that change in terms of transfer error and parameter sensitivity. On MOOSE/Cardinal problems with known closures we will compare recovery on a held-out mesh family with multilevel kriging and Richardson extrapolation.
- **Decisive comparison and scope:** Define restriction and prolongation operators and consistency order explicitly. Confirm the applicable FY2027 DOE Office of Science topic panel and preapplication requirements.

