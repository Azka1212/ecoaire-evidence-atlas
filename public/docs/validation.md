# Validation

Initial checks: 16 December 2026. Final submission review: 17 December 2026.

## Local environment

- Node.js v26.8.2; npm 11.19.1; Vite 6.4.6.
- Chromium 160 through Playwright 1.66.0 (see `package-lock.json` for installed package versions).
- GitHub Actions repeats the checks with Node.js 22 on Ubuntu before deployment.

## Checks completed

- **Five data/model tests passed:** every H/O/C/E and interpretation reference resolves, treatments/replicates match reported sample sizes, rate uses size divided by interval, the published logistic model is reconstructed correctly, and expert records are not counted as independent publications.
- **Four browser tests passed:** study/design/lens filters; source drawer and Escape dismissal; all three interactive study explanations; interpretation switching; downloadable public files.
- **Responsive checks:** all five primary views checked at 1440 and 390 pixels; no document-wide horizontal overflow. The mobile comparison table has a labeled, keyboard-focusable scroll region.
- **Automated accessibility:** axe checks for WCAG 2 A/AA and WCAG 2.1 AA found no serious or critical violations in those ten view/viewport combinations. This is not a claim of complete accessibility conformance or a substitute for user testing.
- **Production build passed:** Vite creates a static artifact using relative paths for GitHub Pages subpath hosting.
- **Visual review:** desktop comparison, source drawer, study model, interpretation view and mobile screenshots reviewed. The methodology PDF was rendered and confirmed to contain exactly one legible page.
- **Scientific traceability:** methods/results and named tables/figures checked for the 19 extracted records. Important boundaries (continued immigration, non-random field sampling, salinity adjustment, observation duration and detection versus zero) are retained in the interface and source audit.

The scientific assessment remains AI-assisted and has not been independently validated by a human ecology expert. External source websites can change; DOIs and named locators provide fallback identification.
