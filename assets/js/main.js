// ==========================================================================
// The Road to Quantum Field Theory — Official Study Cohort Webpage
// Light/Dark Theme · Dual-Lens Switcher · Materials Navigator
// 48-Week Roadmap Tabs & Cross-Quarter Search · BibTeX & CLI Copy Utilities
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2400);
  };

  // ------------------------------------------------------------------------
  // 1. Theme Toggle (Light Monograph Default / Dark Mode)
  // ------------------------------------------------------------------------
  let currentTheme = localStorage.getItem('rtqft_theme') || 'light';
  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    if (themeBtn) {
      const icon = themeBtn.querySelector('#theme-icon');
      if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
    }
    localStorage.setItem('rtqft_theme', theme);
  };
  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Dual-Lens Paradigm View Switcher
  // ------------------------------------------------------------------------
  const lensBtns = document.querySelectorAll('.lens-btn[data-lens-target]');
  const lensPanels = document.querySelectorAll('.lens-panel[data-lens-panel]');

  lensBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lens-target') || 'all';
      lensBtns.forEach((b) => b.classList.toggle('active', b === btn));
      lensPanels.forEach((panel) => {
        const type = panel.getAttribute('data-lens-panel');
        panel.style.display = (target === 'all' || type === target) ? 'block' : 'none';
      });
    });
  });

  // ------------------------------------------------------------------------
  // 4. Materials Navigator Filter & Live Search
  // ------------------------------------------------------------------------
  const materialSearch = document.getElementById('material-search');
  const matBtns = document.querySelectorAll('.filter-btn[data-mat-filter]');
  const materialCards = document.querySelectorAll('.material-card');
  const materialEmpty = document.getElementById('materials-empty');
  let activeMatKind = 'all';
  let materialQuery = '';

  const applyMaterialFilter = () => {
    let visibleCount = 0;
    materialCards.forEach((card) => {
      const kind = card.getAttribute('data-kind') || '';
      const haystack = (card.textContent + ' ' + (card.getAttribute('data-keywords') || '')).toLowerCase();
      const matchKind = activeMatKind === 'all' || kind === activeMatKind;
      const matchQuery = !materialQuery || haystack.includes(materialQuery);
      const show = matchKind && matchQuery;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount += 1;
    });
    if (materialEmpty) {
      materialEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  };

  matBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      matBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeMatKind = btn.getAttribute('data-mat-filter') || 'all';
      applyMaterialFilter();
    });
  });

  if (materialSearch) {
    materialSearch.addEventListener('input', (e) => {
      materialQuery = e.target.value.trim().toLowerCase();
      applyMaterialFilter();
    });
  }

  // ------------------------------------------------------------------------
  // 5. 48-Week Roadmap Quarter Tabs & Cross-Quarter Search
  // ------------------------------------------------------------------------
  const roadmapSearch = document.getElementById('roadmap-search');
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab-target]');
  const tabPanels = document.querySelectorAll('.syllabus-panel[data-tab-panel]');
  const roadmapEmpty = document.getElementById('roadmap-empty');
  let activeTab = 'q1';

  const applyRoadmapView = () => {
    const q = roadmapSearch ? roadmapSearch.value.trim().toLowerCase() : '';
    let totalMatchedRows = 0;

    if (!q) {
      tabPanels.forEach((panel) => {
        const isTarget = panel.getAttribute('data-tab-panel') === activeTab;
        panel.classList.toggle('active', isTarget);
        panel.querySelectorAll('tbody tr').forEach((tr) => {
          tr.style.display = '';
        });
      });
      if (roadmapEmpty) roadmapEmpty.style.display = 'none';
      return;
    }

    tabPanels.forEach((panel) => {
      const panelId = panel.getAttribute('data-tab-panel');
      if (panelId === 'capstones') {
        panel.classList.remove('active');
        return;
      }
      let panelMatches = 0;
      panel.querySelectorAll('tbody tr').forEach((tr) => {
        if (tr.classList.contains('part-row')) {
          tr.style.display = '';
          return;
        }
        const match = tr.textContent.toLowerCase().includes(q);
        tr.style.display = match ? '' : 'none';
        if (match) {
          panelMatches += 1;
          totalMatchedRows += 1;
        }
      });
      panel.classList.toggle('active', panelMatches > 0);
    });

    if (roadmapEmpty) {
      roadmapEmpty.style.display = totalMatchedRows === 0 ? 'block' : 'none';
    }
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab-target') || 'q1';
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (roadmapSearch && roadmapSearch.value) {
        roadmapSearch.value = '';
      }
      applyRoadmapView();
    });
  });

  if (roadmapSearch) {
    roadmapSearch.addEventListener('input', applyRoadmapView);
  }

  // ------------------------------------------------------------------------
  // 6. Bibliography Filter, Search & One-Click Clean BibTeX Copy
  // ------------------------------------------------------------------------
  const bibSearch = document.getElementById('bib-search');
  const bibBtns = document.querySelectorAll('.filter-btn[data-bib-filter]');
  const bibCards = document.querySelectorAll('.bib-card');
  const bibEmpty = document.getElementById('bib-empty');
  let activeBibStatus = 'all';
  let bibQuery = '';

  const applyBibFilter = () => {
    let count = 0;
    bibCards.forEach((card) => {
      const status = card.getAttribute('data-bib-status') || '';
      const matchStatus = activeBibStatus === 'all' || status === activeBibStatus;
      const matchQuery = !bibQuery || card.textContent.toLowerCase().includes(bibQuery);
      const show = matchStatus && matchQuery;
      card.style.display = show ? 'flex' : 'none';
      if (show) count += 1;
    });
    if (bibEmpty) bibEmpty.style.display = count === 0 ? 'block' : 'none';
  };

  bibBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      bibBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeBibStatus = btn.getAttribute('data-bib-filter') || 'all';
      applyBibFilter();
    });
  });

  if (bibSearch) {
    bibSearch.addEventListener('input', (e) => {
      bibQuery = e.target.value.trim().toLowerCase();
      applyBibFilter();
    });
  }

  const BIBTEX_ENTRIES = {
    weinbergQuantumTheoryFields2013: `@book{weinbergQuantumTheoryFields2013,
  author    = {Weinberg, Steven},
  title     = {The Quantum Theory of Fields, Vol. 1: Foundations},
  publisher = {Cambridge University Press},
  year      = {2013},
  isbn      = {978-1-139-64416-7}
}`,
    weinbergQFTVol2_1996: `@book{weinbergQFTVol2_1996,
  author    = {Weinberg, Steven},
  title     = {The Quantum Theory of Fields, Vol. 2: Modern Applications},
  publisher = {Cambridge University Press},
  year      = {1996},
  isbn      = {978-0-521-55002-4}
}`,
    duncanConceptualFrameworkQFT2012: `@book{duncanConceptualFrameworkQFT2012,
  author    = {Duncan, Anthony},
  title     = {The Conceptual Framework of Quantum Field Theory},
  publisher = {Oxford University Press},
  year      = {2012},
  isbn      = {978-0-19-957326-4}
}`,
    haagLocalQuantumPhysics1996: `@book{haagLocalQuantumPhysics1996,
  author    = {Haag, Rudolf},
  title     = {Local Quantum Physics: Fields, Particles, Algebras},
  edition   = {2},
  publisher = {Springer},
  year      = {1996},
  isbn      = {978-3-540-61049-6}
}`,
    schwartzQFTSM2014: `@book{schwartzQFTSM2014,
  author    = {Schwartz, Matthew D.},
  title     = {Quantum Field Theory and the Standard Model},
  publisher = {Cambridge University Press},
  year      = {2014},
  isbn      = {978-1-107-03473-0}
}`,
    schwarzQMQFTAlgebraicGeometric2024: `@book{schwarzQMQFTAlgebraicGeometric2024,
  author    = {Schwarz, Albert S.},
  title     = {Quantum Mechanics and Quantum Field Theory from Algebraic and Geometric Viewpoints},
  series    = {SpringerBriefs in Physics},
  publisher = {Springer},
  year      = {2024},
  isbn      = {978-3-031-67914-8}
}`,
    woitQuantumTheoryGroups2017: `@book{woitQuantumTheoryGroups2017,
  author    = {Woit, Peter},
  title     = {Quantum Theory, Groups and Representations: An Introduction},
  publisher = {Springer},
  year      = {2017},
  isbn      = {978-3-319-64610-7}
}`,
    naberGeometryMinkowski2012: `@book{naberGeometryMinkowski2012,
  author    = {Naber, Gregory L.},
  title     = {The Geometry of Minkowski Spacetime},
  edition   = {2},
  publisher = {Springer},
  year      = {2012}
}`,
    vazRochaCliffordSpinors2016: `@book{vazRochaCliffordSpinors2016,
  author    = {Vaz, Jr., Jayme and da Rocha, Jr., Rold{\\~a}o},
  title     = {An Introduction to Clifford Algebras and Spinors},
  publisher = {Oxford University Press},
  year      = {2016}
}`,
    lounestoCliffordAlgebrasSpinors2001: `@book{lounestoCliffordAlgebrasSpinors2001,
  author    = {Lounesto, Pertti},
  title     = {Clifford Algebras and Spinors},
  edition   = {2},
  publisher = {Cambridge University Press},
  year      = {2001},
  isbn      = {978-0-521-00551-7}
}`,
    scheckClassicalFieldTheory2012: `@book{scheckClassicalFieldTheory2012,
  author    = {Scheck, Florian},
  title     = {Classical Field Theory: On Electrodynamics, Non-Abelian Gauge Theories and Gravitation},
  publisher = {Springer},
  year      = {2012}
}`,
    ryderQuantumFieldTheory2008: `@book{ryderQuantumFieldTheory2008,
  author    = {Ryder, Lewis H.},
  title     = {Quantum Field Theory},
  edition   = {2},
  publisher = {Cambridge University Press},
  year      = {2008}
}`,
    altlandSimonsCondensedMatterFT2010: `@book{altlandSimonsCondensedMatterFT2010,
  author    = {Altland, Alexander and Simons, Ben D.},
  title     = {Condensed Matter Field Theory},
  edition   = {2},
  publisher = {Cambridge University Press},
  year      = {2010}
}`,
    birrellDaviesCurvedSpace1984: `@book{birrellDaviesCurvedSpace1984,
  author    = {Birrell, N. D. and Davies, P. C. W.},
  title     = {Quantum Fields in Curved Space},
  publisher = {Cambridge University Press},
  year      = {1984}
}`,
    rejznerPAQFT2016: `@book{rejznerPAQFT2016,
  author    = {Rejzner, Kasia},
  title     = {Perturbative Algebraic Quantum Field Theory: An Introduction for Mathematicians},
  publisher = {Springer},
  year      = {2016},
  isbn      = {978-3-319-25899-7}
}`,
    waldQFTCurvedSpacetime1994: `@book{waldQFTCurvedSpacetime1994,
  author    = {Wald, Robert M.},
  title     = {Quantum Field Theory in Curved Spacetime and Black Hole Thermodynamics},
  publisher = {University of Chicago Press},
  year      = {1994},
  isbn      = {978-0-226-87027-4}
}`,
    streaterWightmanPCT2000: `@book{streaterWightmanPCT2000,
  author    = {Streater, Raymond F. and Wightman, Arthur S.},
  title     = {PCT, Spin and Statistics, and All That},
  publisher = {Princeton University Press},
  year      = {2000},
  isbn      = {978-0-691-07062-9}
}`,
    burgessIntroEFT2020: `@book{burgessIntroEFT2020,
  author    = {Burgess, C. P.},
  title     = {Introduction to Effective Field Theory},
  publisher = {Cambridge University Press},
  year      = {2020},
  isbn      = {978-0-521-19547-8}
}`,
    manoharIntroEFT2018: `@misc{manoharIntroEFT2018,
  author       = {Manohar, Aneesh V.},
  title        = {Introduction to Effective Field Theories},
  year         = {2018},
  howpublished = {Les Houches Lecture Notes, arXiv:1804.05863 [hep-ph]}
}`,
    fewsterRejznerAQFT2019: `@misc{fewsterRejznerAQFT2019,
  author       = {Fewster, Christopher J. and Rejzner, Kasia},
  title        = {Algebraic Quantum Field Theory -- An Introduction},
  year         = {2019},
  howpublished = {arXiv:1904.04051 [math-ph]}
}`
  };

  const copyText = async (text, btn) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (btn) {
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 1400);
    }
    showToast('Copied to clipboard.');
  };

  document.querySelectorAll('[data-copy-bib]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-copy-bib');
      if (key && BIBTEX_ENTRIES[key]) {
        copyText(BIBTEX_ENTRIES[key], btn);
      }
    });
  });

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const el = targetId ? document.getElementById(targetId) : null;
      if (el) {
        copyText(el.textContent.trim(), btn);
      }
    });
  });
});
