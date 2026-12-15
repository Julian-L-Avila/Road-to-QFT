SHELL := /bin/bash

LATEXMK := TEXINPUTS="./common//:../common//:$$TEXINPUTS" \
           BIBINPUTS="./bibliography//:../bibliography//:$$BIBINPUTS" \
           latexmk -pdf -cd -r $(CURDIR)/.latexmkrc

GUIDE_SRC := guide/main.tex $(wildcard guide/sections/*.tex) \
             common/qft-macros.sty bibliography/references.bib
GUIDE_OUT := docs/road-to-qft-guide.pdf

.PHONY: all guide templates check clean

all: guide

guide: $(GUIDE_OUT)

$(GUIDE_OUT): $(GUIDE_SRC)
	umask 022 && mkdir -p build/guide docs
	umask 022 && $(LATEXMK) -outdir=$(CURDIR)/build/guide guide/main.tex
	umask 022 && cp build/guide/main.pdf $(GUIDE_OUT)

templates: common/qft-macros.sty
	umask 022 && mkdir -p build/templates
	umask 022 && $(LATEXMK) -outdir=$(CURDIR)/build/templates \
		templates/weekly-session.tex
	umask 022 && cp build/templates/weekly-session.pdf \
		templates/weekly-session.pdf
	umask 022 && $(LATEXMK) -outdir=$(CURDIR)/build/templates \
		templates/problem-sheet.tex
	umask 022 && cp build/templates/problem-sheet.pdf \
		templates/problem-sheet.pdf

check:
	@python3 -c 'import pathlib, sys; \
	bad = []; \
	[bad.append((str(p), i, len(line), line)) \
	 for p in sorted(pathlib.Path(".").rglob("*")) \
	 if p.suffix in {".tex", ".sty"} and "build" not in p.parts \
	 for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1) \
	 if len(line) > 80]; \
	print(f"Checked .tex/.sty line lengths: {len(bad)} violations."); \
	[print(f"  {f}:{n} ({l} chars): {s}") for f, n, l, s in bad]; \
	sys.exit(1 if bad else 0)'
	@test -z "$$(find . -perm /o+w -print -quit)" && \
		echo "Checked file permissions: 0 world-writable paths." || \
		(echo "ERROR: World-writable files found!" && find . -perm /o+w && exit 1)

clean:
	rm -rf build
