# Root latexmk configuration for road-to-qft
ensure_path('TEXINPUTS', './common//', '../common//', '../../common//');
ensure_path('BIBINPUTS', './bibliography//', '../bibliography//', '../../bibliography//');

$pdf_mode = 1;
$pdflatex = 'pdflatex -interaction=nonstopmode -halt-on-error -file-line-error %O %S';
$bibtex_use = 2;
