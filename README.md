# Evidence Atlas: freshwater invasions

A working interactive comparison of the **propagule pressure hypothesis** across three freshwater studies. It shows how the same hypothesis is interpreted, operationalized and tested, with every H/O/C/E record traceable to its sources.

**Live application:** https://azka1212.github.io/ecoaire-evidence-atlas/

**Repository:** https://github.com/Azka1212/ecoaire-evidence-atlas

Prepared for the EcoAIRE screening task, Ref. 44/2026.

## Explore the application

- **Compare studies:** select publications and designs; switch among hypothesis, operationalization, context and evidence.
- **Study explorer:** inspect source-linked records and three interactive explanations: an immigration treatment matrix, a reconstruction of a published logistic model, and dose-specific algal density summaries.
- **Interpret the differences:** distinguish differences in measurement from differences in the meaning of the claim. No effect sizes or support votes are pooled.
- **Trace to source:** each record opens a source drawer with named sections, tables or figures and links to the relevant article section or PDF page. Escape closes the drawer.
- Download the structured extraction data or copy a direct link to a study view.

The site is static, requires no login or API key, and performs no server-side computation. Reading source publications requires internet access. Fonts have local serif and sans-serif fallbacks.

## Screenshots

![Comparison view](public/docs/screenshots/comparison.png)

![Study explorer with source trace](public/docs/screenshots/source-trace.png)

![Mobile comparison](public/docs/screenshots/mobile.png)

## Selected publications

1. Drake, J. M., Baggenstos, P. & Lodge, D. M. (2005). **Propagule pressure and persistence in experimental populations.** _Biology Letters_, 1(4), 480–483. https://doi.org/10.1098/rsbl.2005.0375 · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC1626370/)
2. Korsu, K. & Huusko, A. (2009). **Propagule pressure and initial dispersal as determinants of establishment success of brook trout (Salvelinus fontinalis Mitchill 1814).** _Aquatic Invasions_, 4(4), 619–626. https://doi.org/10.3391/ai.2009.4.4.8 · [Full text](https://pdfs.semanticscholar.org/afda/c14d4e4c606d34c013a3c3daf2add576f162.pdf)
3. Acosta, F., Zamor, R. M., Najar, F. Z., Roe, B. A. & Hambright, K. D. (2015). **Dynamics of an experimental microbial invasion.** _PNAS_, 112(37), 11594–11599. https://doi.org/10.1073/pnas.1505204112 · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4577205/)

They contrast **planned immigration rate and persistence**, **cumulative stocking and site establishment**, and **single inoculation density and short-term cell concentration**. The third study uses lake-derived assemblages adjusted to **2.3 ppt salinity**, which is explicitly retained as a qualification on freshwater generalization.

[Selection rationale and alternatives](public/docs/paper-selection.md) · [Source audit and interpretation limits](public/docs/source-audit.md)

## Methodology (maximum one page)

The canonical one-page description is [methodology.pdf](public/docs/methodology.pdf), with matching editable [Markdown text](public/docs/methodology.md). It explains selection, H/O/C/E extraction, evidence coding, numerical transformations and limitations.

The [Hi Knowledge Invasion Biology Hypothesis Network](https://v2020.hi-knowledge.org/invasion-biology/) and its [expert workbook](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Propagule_pressure.xlsx) provide the starting point. Both worksheets were inspected. Rows 32 and 33 code separate outcomes from Drake et al.; they are not independent publications. The other two papers were identified by supplementary searching and were not found in this retrieved workbook. Expert labels are retained separately from project assessments in the [crosswalk](public/data/hi-knowledge-crosswalk.json).

## Reproduce locally

Requires Node.js 20.19+ or 22.12+ and npm. Tested with the versions recorded in [validation.md](public/docs/validation.md).

```sh
npm ci
npm run dev
```

Open the address printed by Vite. A local server is needed because the application fetches JSON; opening `index.html` directly as a local file will not load the records.

```sh
npm test
npm run build
npm run preview
```

The production build is in `dist/`. All asset paths are relative, allowing deployment beneath the repository subpath on GitHub Pages.

For the browser and accessibility checks:

```sh
npx playwright install chromium
npm run test:ui
```

Tests check source-reference integrity, experiment sizes, rate calculations, model reconstruction, filters, source dialogs, interactive explanations, mobile overflow and serious/critical WCAG accessibility violations.

## Repository structure

```text
src/main.js                       Interface, source tracing and D3 visualizations
src/models.js                     Numerical transformations of reported values
src/style.css                     Responsive styling and print rules
public/data/studies.json           19 extracted H/O/C/E records, references and interpretations
public/data/hi-knowledge-crosswalk.json  Selected expert workbook records and checksum
public/docs/                      Methodology, rationale, audit, screenshots, validation
scripts/                          Reproducible PDF generation
 tests/                           Data, browser and accessibility checks
.github/workflows/pages.yml       Test, build and GitHub Pages deployment
```

Publications, original figures, private correspondence, the screening invitation and local working copies are not included in the public repository. The ignored `.research/` folder in the Desktop checkout holds local research material. The application uses paraphrases and attributed numerical summaries; article rights remain with their owners.

## Data and interpretation conventions

- H = hypothesis, O = operationalization, C = context, E = evidence.
- Every record has a stable ID and source references. All prose is a project paraphrase unless explicitly identified otherwise.
- **Support:** reported result agrees with the tested prediction. **Neutral:** no relevant effect detected on the narrower test. **Contradict:** directly opposing evidence, if present. No selected record directly contradicts the broad hypothesis.
- Labels are qualitative project assessments, not formal risk-of-bias ratings, posterior probabilities or a systematic estimate of support.
- The immigration matrix depicts design values; the trout curve is reconstructed from published coefficients; algal values are reported summaries, not invented raw data. Error terms on algal summaries are SD, not SE or confidence intervals.
- Numeric results across studies have different units and endpoints. The application does not compare their magnitudes on a common axis.

## AI assistance disclosure

**OpenAI Codex assisted with literature searching and screening, reading and extracting the source material, selecting and interpreting the studies, designing and implementing the application, drafting documentation, and running checks.** Source-linked records, interpretation boundaries, data transformations and test results are provided for inspection. AI assistance is substantial; no independent human expert validation is claimed. The applicant should review the cited passages and be prepared to explain the scientific and implementation choices during the interview.

## Deployment

The GitHub Actions workflow runs data tests, builds the site, and deploys the `dist/` artifact to GitHub Pages. GitHub Pages must use **GitHub Actions** as its source. Browser tests are reproducible locally; the CI workflow also runs them before deployment.

## License

Original application code and project-authored documentation: MIT, see [LICENSE](LICENSE). Third-party publications, annotations and fonts retain their own rights; the code license does not relicense them. The expert-workbook excerpt is attributed to Hi Knowledge and provided as a small provenance crosswalk.
