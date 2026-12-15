# The Road to Quantum Field Theory (`road-to-qft`)

> **A Synchronized Dual-Lens Study Route & Collaborative Seminar Repository for Physics B.Sc. Graduates Advancing Toward M.Sc. and Ph.D. Research**

Welcome to **`road-to-qft`** — our guiding repository, syllabus, LaTeX workspace, and study methodology for mastering Quantum Field Theory together.

Rather than choosing between *purely recipe-driven diagrammatics* and *purely abstract mathematical axiomatics*, this program pairs **two complementary paradigms synchronously** across every module:

| Lens | Paradigm | Core Perspective | Anchor Texts |
| :--- | :--- | :--- | :--- |
| **Lens A** | **Algebraic & Geometric** *(Bottom-Up Structural)* | Spacetime & spin geometry ($\mathrm{Cl}(1,3)$, $\mathrm{Spin}^+(1,3) \cong \mathrm{SL}(2,\mathbb{C})$), Wigner's Poincaré representations, smeared operator-valued distributions $\hat{\phi}(f)$, Wightman axioms, Haag–Kastler local nets $\mathcal{A}(O)$, Bogoliubov/Unruh KMS states, and perturbative algebraic QFT (pAQFT). | Naber, Vaz & da Rocha, Woit, Schwarz (2024), Weinberg Vol. 1, Duncan, Haag, Birrell & Davies, Rejzner |
| **Lens B** | **Symmetry & Effective Field Theory** *(Modern Conceptual)* | Locality, unitarity, cluster decomposition, and symmetry ordered by energy scale $E/\Lambda$; path integrals, generating functionals ($\mathcal{Z}[J], \mathcal{W}[J], \Gamma[\phi_{\mathrm{cl}}]$), background field method, Wilsonian RG flows, Yang–Mills/BRST, Goldstone/Higgs SSB, chiral perturbation theory, and quantum anomalies. | Weinberg Vol. 1 & 2, Ryder, Altland & Simons, Scheck, Schwartz, Manohar, Polchinski, Burgess |

---

## Start Here: Live Cohort Webpage & Fellows' PDF Prospectus

- **Official Seminar Webpage:** **[`https://julian-l-avila.github.io/Road-to-QFT/`](https://julian-l-avila.github.io/Road-to-QFT/)** *(interactive 48-week roadmap, dual-lens bridge explorer, PDF/LaTeX archive, and one-click BibTeX library — deployed automatically via GitHub Actions)*
- **Fellows' PDF Study Guide:** **[`docs/road-to-qft-guide.pdf`](docs/road-to-qft-guide.pdf)** — *The Road to Quantum Field Theory: A Synchronized Dual-Lens Route* (covers our vision, how we learn together week by week, the 48-week roadmap, what we will command by Week 48, and our audited `~/Bücher` literature strategy).

To rebuild the guide and verify all LaTeX templates locally:

```bash
umask 022 && make          # Compiles guide/main.tex -> docs/road-to-qft-guide.pdf
umask 022 && make templates # Verifies weekly-session.tex and problem-sheet.tex
make check                 # Enforces <= 80-char LaTeX line length & safe file permissions
```

---

## Program Architecture at a Glance

- **Cohort Baseline:** Standard Physics B.Sc. core (Lagrangian/Hamiltonian mechanics, covariant electrodynamics, special relativity, Sakurai/Shankar-level quantum mechanics). Differential forms, Clifford/Lie algebras, tempered distributions, operator algebras, and fibre bundles are built **just-in-time** inside the curriculum.
- **Weekly Time Commitment:** **5.5–6.0 hours/week target** (`~3.75 h` individual reading & problem solving + `1.75 h` live Dual-Lens Seminar), with an explicit **4.0 hours/week Minimum Floor** (`2.5 h` solo + `1.5 h` seminar) for high-load weeks so nobody falls behind.
- **Total Duration:** **48 Weeks (4 Quarters × 12 Weeks)** — 11 synchronized study weeks + 1 Capstone Synthesis week per quarter.

| Quarter | Weeks | Unifying Theme | Quarter Capstone (Week 12 / 24 / 36 / 48) |
| :--- | :---: | :--- | :--- |
| **[Quarter I](quarters/q1-spacetime-spin-symmetries/README.md)** | 01–12 | **Spacetime, Spin Geometry, Poincaré UIRs & Classical Effective Actions** | From $\mathrm{Cl}(1,3)$ and Wigner's little groups ($\mathrm{SU}(2)$, $\mathrm{ISO}(2)$) to the complete $C,P,T$-audited $d \le 6$ scalar/spinor/vector effective Lagrangian. |
| **[Quarter II](quarters/q2-quantization-functionals-fock/README.md)** | 13–24 | **Operator-Valued Distributions, Local Algebras & Functional Integrals** | Wightman tube analyticity $\leftrightarrow$ Wick rotation, Källén–Lehmann positivity ($0 \le Z < 1$), 1-loop 1PI effective action $\Gamma[\phi_{\mathrm{cl}}]$, and polarized QED tree cross section. |
| **[Quarter III](quarters/q3-renormalization-rg-paqft/README.md)** | 25–36 | **Wilsonian Renormalization, EFT Matching & Perturbative AQFT** | 1-loop $\beta(\lambda)$ in $\lambda\phi^4$ via three methods (Wilsonian shells, $\overline{\mathrm{MS}}$, and Epstein–Glaser diagonal distribution extension) + heavy-scalar tree/1-loop EFT matching. |
| **[Quarter IV](quarters/q4-gauge-anomalies-curved-space/README.md)** | 37–48 | **Non-Abelian Gauge Theories, SSB, Anomalies & Curved-Spacetime QFT** | Graduate Symposium: 30-min talk + 6–10 page dual-lens paper (e.g., Yang–Mills BRST & asymptotic freedom, SM anomaly cancellation & index theory, CCWZ ChPT, or Unruh KMS states). |

---

## Repository Map

```text
road-to-qft/
├── index.html                # Official seminar webpage (GitHub Pages)
├── assets/                   # Monograph CSS, JS interactivity & SVG/OG branding
├── .github/workflows/        # Automated GitHub Pages deployment (pages.yml)
├── README.md                 # Project overview & quick start
├── METHODOLOGY.md            # How we study together, rotating roles & sign conventions
├── SYLLABUS.md               # Complete week-by-week (Weeks 01–48) dual-lens syllabus
├── LITERATURE.md             # Full audit of ~/Bücher holdings + prioritized book requests
├── Makefile                  # Reproducible PDF builds & formatting/permission checks
├── .latexmkrc                # Shared TEXINPUTS / BIBINPUTS path setup for LaTeX editors
├── bibliography/
│   └── references.bib        # Master BibLaTeX database (existing + requested + arXiv)
├── common/
│   └── qft-macros.sty        # Shared math macros & Lens A / Lens B / Bridge boxes
├── docs/
│   └── road-to-qft-guide.pdf # Compiled PDF prospectus for the study cohort
├── guide/
│   ├── main.tex              # Master LaTeX source for the cohort PDF guide
│   └── sections/             # Modular sections (01..05)
├── templates/
│   ├── weekly-session.{tex,pdf} # LaTeX template & PDF preview for weekly seminar notes
│   └── problem-sheet.{tex,pdf}  # LaTeX template & PDF preview for problem solutions
└── quarters/
    ├── q1-spacetime-spin-symmetries/
    │   ├── README.md
    │   └── week-01-kickoff.md # Ready-to-run Week 01 reading & problem plan!
    ├── q2-quantization-functionals-fock/
    ├── q3-renormalization-rg-paqft/
    └── q4-gauge-anomalies-curved-space/
```

---

## Immediate Next Steps (Week 0 Kickoff)

1. **Distribute [`docs/road-to-qft-guide.pdf`](docs/road-to-qft-guide.pdf)** to every fellow in the study group.
2. **Read [`METHODOLOGY.md`](METHODOLOGY.md)** and pick your recurring weekly 105-minute seminar slot and initial role rotation (**Structural Lead [Lens A]**, **Effective Lead [Lens B]**, **Bridge Scribe**).
3. **Check [`LITERATURE.md`](LITERATURE.md)**: **100% of Quarter I's textbooks are already in `~/Bücher`**, so you can launch Week 01 immediately while acquiring the four Tier-1 books needed by Quarter II.
4. **Open [`quarters/q1-spacetime-spin-symmetries/week-01-kickoff.md`](quarters/q1-spacetime-spin-symmetries/week-01-kickoff.md)** and begin Week 01!
