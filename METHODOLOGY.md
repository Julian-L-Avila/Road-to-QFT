# Collaborative Study Methodology: The Synchronized Dual-Lens Seminar

A self-organized QFT study group thrives when expectations are clear, weekly preparation fits reliably inside **4 to 6 hours**, and every member actively derives physics rather than passively watching someone else talk. This document defines our operational protocol.

---

## 1. Weekly Time Budget (`5.5 h` Target / `4.0 h` Minimum Floor)

Our non-negotiable baseline is **at least 4.0 hours per week**. In normal weeks we aim for **5.5–6.0 hours**. Whenever a fellow faces exams, thesis deadlines, or travel, they declare a **Floor Week (`4.0 h`)** in advance instead of skipping the meeting.

| Phase | Standard Week (`5.5 h`) | Busy / Floor Week (`4.0 h`) | What You Actually Do |
| :--- | :---: | :---: | :--- |
| **1. Active Reading & Blank-Sheet Reconstruction** | `2.00 h` | `1.50 h` | Read the shared core (`15–25` pages). Every 3–4 pages, close the book and re-derive the key equation on blank paper. Write down at least **1 sharp question**. |
| **2. Weekly Problem Work** | `1.75 h` | `1.00 h` | Solve the weekly **Anchor Problem** (mandatory for all). In Standard mode, Leads also prepare their presentation derivation or extension exercise. |
| **3. Live Dual-Lens Seminar** | `1.75 h` | `1.50 h` | Synchronous group session (`90–105 min`): Lens A derivation + Lens B calculation + Dual-Lens Bridge synthesis + problem audit. |
| **Total** | **`5.50 h`** | **`4.00 h`** | **`220–275 hours/year` of deep, compounding mastery** |

---

## 2. Rotating Seminar Roles

Rather than forcing everyone to prepare deep presentations on *both* operator algebras and loop integrals every single week, we rotate three specialized roles cyclically:

### Role A — Structural Lead (*Lens A: Algebraic & Geometric*)
- **Focus:** Definitions, coordinate-free or algebraic structures, domain/regularity hypotheses, and rigorous theorems.
- **In the Seminar (`30 min`):** Presents the mathematical spine on a chalkboard or shared tablet. Highlights *where naive textbook manipulations fail* (e.g., $\mathrm{Pin}(1,3)$ sign choices, why $\hat{\phi}(x)$ is not a Hilbert-space operator at a point, why Haag's theorem invalidates a global unitary interaction picture).

### Role B — Effective & Calculational Lead (*Lens B: Symmetry & EFT*)
- **Focus:** Physical intuition, dimensional analysis, symmetry constraints, functional/diagrammatic methods, and explicit calculation.
- **In the Seminar (`30 min`):** Walks through the symmetry/power-counting logic and presents a clean, step-by-step solution to the week's **Anchor Problem**.

### Role C — Bridge Scribe & Peer Reviewer (*Dual-Lens Synthesis*)
- **Focus:** Connecting the two lenses and maintaining our collective repository memory.
- **In the Seminar (`25 min`):** Facilitates the **Weekly Bridge Question** discussion (listed for every week in [`SYLLABUS.md`](SYLLABUS.md)).
- **After the Seminar (`~45 min` from prep budget):** Typesets a concise 2–4 page seminar summary in `quarters/qX-.../` using [`templates/weekly-session.tex`](templates/weekly-session.tex) and reviews problem PRs.

### Adapting to Cohort Size $N$
- **$N = 3$ Fellows:** Pure 3-week cycle (`Lens A -> Lens B -> Scribe -> Lens A`). Over 48 weeks, every fellow leads each role 16 times.
- **$N = 4$ Fellows:** Add **Role D — Problem Critic & Toy-Model Tester**, who tests the week's claims on a $0\mathrm{D}$ or $0+1\mathrm{D}$ toy model (harmonic/anharmonic oscillator, finite Grassmann integral, or $1+1\mathrm{D}$ field) and audits all signs/factors of $2\pi$.
- **$N = 2$ Fellows:** Fellow 1 leads Lens A, Fellow 2 leads Lens B, and both co-write the 1-page `bridgebox` summary together during the final 20 minutes, swapping roles weekly.
- **$N \ge 5$ Fellows:** Assign a Lead + Co-Reviewer to Lens A and Lens B; Co-Reviewers lead the problem critique and PR checks.

---

## 3. Live Session Runbook (`105 Minutes`)

1. **`00–05 min` — Check-In & Convention Check:** State Floor/Standard mode for each member; confirm metric/Fourier conventions for the day's texts.
2. **`05–35 min` — Lens A Block (Structural Lead):** Board/tablet derivation. Peers interrupt whenever an assumption is unstated.
3. **`35–65 min` — Lens B Block (Effective Lead):** Scaling & symmetry setup + complete walkthrough of the Anchor Problem.
4. **`65–90 min` — Dual-Lens Bridge Debate (Bridge Scribe):** Collaboratively answer the week's Bridge Question and draft the 4–5 bullet synthesis for the repo notes.
5. **`90–105 min` — Problem Audit & Handoff:** Compare individual problem sheets, park any deep unresolved question in a Git Issue for the Quarter Capstone, and confirm next week's roles.

---

## 4. Standard Conventions & Weinberg Sign-Translation Table

Different QFT masterpieces use opposite Minkowski metric signatures. Rather than fighting over conventions in Week 3, we standardize **all repository notes and problem sheets** on the **mostly-minus ("West Coast" / Particle & Clifford)** convention while keeping an explicit translation table for **Weinberg ("East Coast" / GR)**:

| Quantity | Repo Standard (`qft-macros.sty`, Vaz & da Rocha, Schwartz, Birrell & Davies) | Weinberg Vol. 1 & 2, Carroll, Wald |
| :--- | :--- | :--- |
| **Units** | $\hbar = c = 1$ ($[E] = [p] = [m] = M^1$, $[x] = [t] = M^{-1}$) | $\hbar = c = 1$ |
| **Metric $\eta_{\mu\nu}$** | $\mathrm{diag}(+1, -1, -1, -1)$ | $\mathrm{diag}(-1, +1, +1, +1)$ |
| **On-shell condition** | $p^2 = p_\mu p^\mu = E^2 - \bm{p}^2 = +m^2$ | $p^2 = \eta_{\mu\nu}p^\mu p^\nu = -E^2 + \bm{p}^2 = -m^2$ |
| **Clifford algebra** | $\{\gamma^\mu, \gamma^\nu\} = 2\eta^{\mu\nu}\mathbf{1} \implies (\gamma^0)^2 = +\mathbf{1},\; (\gamma^i)^2 = -\mathbf{1}$, i.e. $\mathrm{Cl}(1,3)$ | $\{\gamma^\mu, \gamma^\nu\} = 2\eta^{\mu\nu}\mathbf{1}$ (often written with $-2\eta^{\mu\nu}$ or $i$-factors; note Weinberg's $(\gamma^0)^2 = -\mathbf{1}$) |
| **Scalar kinetic term** | $\mathcal{L} = +\frac{1}{2}(\partial_\mu \phi)(\partial^\mu \phi) - \frac{1}{2}m^2\phi^2 - V(\phi)$ | $\mathcal{L} = -\frac{1}{2}(\partial_\mu \phi)(\partial^\mu \phi) - \frac{1}{2}m^2\phi^2 - V(\phi)$ |
| **Dirac Lagrangian** | $\mathcal{L} = \bar{\psi}(i\gamma^\mu\partial_\mu - m)\psi$ | $\mathcal{L} = -\bar{\psi}(\gamma^\mu\partial_\mu + m)\psi$ (with Weinberg's $\beta = i\gamma^0$) |
| **Fourier transform** | $\phi(x) = \int \frac{\mathrm{d}^4 p}{(2\pi)^4}\, e^{-ip\cdot x}\tilde{\phi}(p)$, where $p\cdot x = E t - \bm{p}\cdot\bm{x}$ | $\phi(x) = \int \frac{\mathrm{d}^4 p}{(2\pi)^4}\, e^{+ip\cdot x}\tilde{\phi}(p)$, where $p\cdot x = -E t + \bm{p}\cdot\bm{x}$ (identical phase $e^{-iEt + i\bm{p}\cdot\bm{x}}$!) |

> **Golden Rule:** Notice that the plane-wave phase $e^{-iEt + i\bm{p}\cdot\bm{x}}$ for a positive-frequency mode is **identical** in both conventions!

---

## 5. Five Study Habits That Separate Researchers from Passive Readers

1. **The Blank-Sheet Rule:** If you cannot reproduce a 1-page derivation with the book closed, you have not learned it yet—you have merely agreed with the author's typesetting.
2. **Toy-Model First ($d=0$ and $d=0+1$):** Every functional determinant, Grassmann integral, Schwinger–Dyson identity, Ward identity, or Faddeev–Popov Jacobian works already for finite-dimensional integrals ($d=0$) or quantum mechanics ($d=0+1$). Prove it there in 10 minutes before lifting to $d=3+1$.
3. **Dimension & Symmetry Pre-Audit:** Check engineering dimension $[\mathcal{O}]$, $\mathrm{SL}(2,\mathbb{C})$ dotted/undotted index matching, and $C, P, T$ parity *before* computing an integral.
4. **Smearing & Localization Reflex:** Whenever you meet $\delta^{(3)}(\bm{0})$, $\hat{\phi}(x)^2$, or infinite-volume vacuum shifts, smear against $f \in \mathscr{S}(\mathbb{R}^{1,3})$ and restrict to a bounded causal diamond $O \subset \mathbb{R}^{1,3}$.
5. **Quarter Capstone Consolidation (Weeks 12, 24, 36, 48):** Never rush into a new quarter with half-digested foundations. Every 12th week has zero new reading and is dedicated entirely to synthesizing both lenses on one flagship multi-part problem.

---

## 6. Git & LaTeX Collaboration Rules

- **Line-Length & Formatting Standard:** Keep all `.tex` and `.sty` lines wrapped at **`<= 80` characters** (enforced automatically by `make check`) for clean side-by-side diffs and Vim navigation.
- **Permissions Standard:** Always run build/directory commands under `umask 022` (built into `Makefile` and checked by `make check` so zero world-writable files ever enter the workspace).
- **File Naming inside Quarters:**
  - Seminar summary notes: `quarters/q1-spacetime-spin-symmetries/notes/week-01-minkowski-forms.tex`
  - Individual/merged problem solutions: `quarters/q1-spacetime-spin-symmetries/problems/week-01-<handle>.tex` (or a single peer-reviewed `week-01-solutions.tex`).
- **Branch Workflow:**
  1. `git checkout -b q1/week-01-notes`
  2. Copy `templates/weekly-session.tex` or `templates/problem-sheet.tex` into the quarter directory.
  3. Run `make check` and `latexmk -pdf` to ensure clean compilation.
  4. Open a Pull Request (or review together at the end of the session) and merge into `main`.
