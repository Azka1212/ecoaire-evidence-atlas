# Evidence Atlas: freshwater invasions

An interactive comparison of how three freshwater studies interpret and test the **propagule pressure hypothesis**. Explore each study's hypothesis, operationalization, context and evidence (H/O/C/E), then trace the findings to the original publications.

**[Open the application](https://azka1212.github.io/ecoaire-evidence-atlas/)**

## Using the application

- **Compare studies:** select publications, filter by study design, and compare the four H/O/C/E dimensions.
- **Study explorer:** explore introduction schedules, a published stocking model, and reported algal-density summaries. Open **Trace to source** to inspect the relevant section, table, figure or PDF page.
- **Interpret the differences:** examine how arrival measures, definitions of success, ecological conditions and study designs affect comparability.

The application runs entirely in the browser and requires no account, API key or backend.

## Selected publications

| Publication                                                                                                                                                                                                                                | Arrival measure            | Outcome                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- | ------------------------------------ |
| [Drake, Baggenstos & Lodge (2005)](https://doi.org/10.1098/rsbl.2005.0375). _Propagule pressure and persistence in experimental populations._ Biology Letters 1(4), 480–483.                                                               | Planned immigration rate   | Water-flea persistence after 41 days |
| [Korsu & Huusko (2009)](https://doi.org/10.3391/ai.2009.4.4.8). _Propagule pressure and initial dispersal as determinants of establishment success of brook trout (Salvelinus fontinalis Mitchill 1814)._ Aquatic Invasions 4(4), 619–626. | Cumulative fish releases   | Site-level establishment             |
| [Acosta et al. (2015)](https://doi.org/10.1073/pnas.1505204112). _Dynamics of an experimental microbial invasion._ PNAS 112(37), 11594–11599.                                                                                              | Single inoculation density | Algal concentration seven days later |

These studies were selected to contrast exposure processes, endpoints and inferential designs. The algal study used lake-derived communities adjusted to **2.3 ppt salinity and 15 °C**; this qualification is retained throughout the comparison.

## Methodology and extracted material

- **[One-page methodology](public/docs/methodology.pdf)** — selection, extraction, evidence assessment and visualization methods; [editable source](public/docs/methodology.md).
- **[Paper-selection rationale](public/docs/paper-selection.md)** — why the three studies form a useful comparison.
- **[Extracted records](public/data/studies.json)** — 19 source-linked H/O/C/E records, publication references, reported values and cross-study interpretations.
- **[Expert-annotation crosswalk](public/data/hi-knowledge-crosswalk.json)** — selected records from the [Hi Knowledge propagule-pressure workbook](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Propagule_pressure.xlsx), linked from its [hypothesis network](https://v2020.hi-knowledge.org/invasion-biology/). Drake appears in rows 32–33 as two outcomes from one paper. The other two publications were added through supplementary searching.
- **[Source audit](public/docs/source-audit.md)** and **[source manifest](public/data/source-manifest.json)** — locators, numerical checks, interpretation boundaries and retrieval provenance.

Evidence labels refer to individual tests: **support** means the reported result agrees with the prediction; **neutral** means no relevant effect was detected on the narrower test. No selected record directly contradicts the broad hypothesis. Findings are not pooled into a common effect size or a literature-wide support score.

The immigration matrix reconstructs treatment rates; the trout curve uses published regression coefficients; algal values are reported means and standard deviations. Original figures and unreported raw observations are not reproduced.

## Interface screenshots

![Comparison of the three studies](public/docs/screenshots/comparison.png)

![Source tracing in the study explorer](public/docs/screenshots/source-trace.png)

![Mobile interface](public/docs/screenshots/mobile.png)

## Run and verify

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. To validate and build:

```sh
npm test
npx playwright install chromium
npm run test:ui
npm run build
npm run preview
```

Data tests check source references, experiment sizes and numerical transformations. Browser tests cover interactions, source tracing, keyboard navigation, mobile layout and automated accessibility. See the [validation record](public/docs/validation.md) for scope and limitations.

The static production site is generated in `dist/`. The [GitHub Actions workflow](.github/workflows/pages.yml) tests, builds and deploys it to GitHub Pages. Relative asset paths support repository-subpath hosting.

## Source organization

- `src/`: interface, styling and numerical transformations.
- `public/data/`: extracted evidence and provenance.
- `public/docs/`: methodology, scientific documentation and screenshots.
- `tests/`: data/model and browser tests.
- `scripts/make_methodology.py`: regenerates the methodology PDF from Markdown using Python and ReportLab.

## AI assistance disclosure

OpenAI Codex assisted with literature searching and selection, source extraction and interpretation, application design and implementation, documentation, and verification. Scientific interpretations are AI-assisted; no independent human expert validation is claimed. Source locators, extracted material and limitations are provided for verification.

## License

Original application code and project-authored documentation are provided under the [MIT License](LICENSE). Third-party publications, annotations and fonts retain their own rights. Local research working copies and private correspondence are excluded from the repository.
