# Source audit and interpretation boundaries

Audit date: 16 December 2026. All displayed records are paraphrases, with source IDs in `data/studies.json`. No study's full text or original figures are redistributed with the site. Local working copies are in the ignored `.research/` folder.

## Drake et al. (2005)

- Full PMC article reviewed, including Methods, Results, Figures 1–2 and Tables 1–2.
- **Methods §2(a), Table 1:** 2/4/6/8 individuals per event crossed with intervals of 2/4/6/8 days; seven replicates per cell, 112 populations; about 750 mL; parthenogenetic females; food ad libitum; 41 days; introductions cease after extinction.
- **Methods §2(b)(ii), Results §3(b):** persistence is extant at the experiment's end; 12/112 extinct; immigration-rate logistic p = 0.009; event-size and frequency terms not significant conditional on rate. Do not confuse this with marginal visual trends.
- **Results §3(a):** final-abundance frequency p = 0.007 and event-size p = 0.928 are conditional model terms. A different endpoint yields a different component assessment.
- **Visualization:** a treatment matrix, not a heatmap of observed success. Rates are calculated before rounding; 2/6 is one-third, not exactly 0.33.
- **Excel crosswalk:** “Relevant papers,” rows 32 and 33. Expert codes: Supported; Total number released; Recruitment/reproduction or Establishment/persistence. The app refines the exposure from the primary methods and does not invent expert codes for the other papers.

## Korsu & Huusko (2009)

- Complete eight-page article read. Printed pages 619–626 correspond to PDF pages 1–8. Results page 622 was also visually checked against Table 2 and Figure 1.
- **Material and Methods, pp. 620–621:** stocking records, supplemental sources and field sampling; 54 catchments; logistic predictors ln total releases, event count and years since last event; suitable habitats targeted and catchments not randomly selected.
- **Table 2, p. 622:** B = 0.493 for ln releases; intercept = −4.493; release-term SE = 0.165; p = 0.003; event-count p = 0.949; elapsed-time p = 0.100. Nagelkerke R² = 0.28 appears in Results.
- **Figure 1 and Results, p. 622:** approximately 8,000 releases is the median among successful sites. It is not a universal threshold. The fitted model predicts roughly 48.4% at that count.
- **Separate analysis:** the tagging/recapture study concerns six rivers and 221 recaptures; it is not the 54-catchment establishment dataset. The application does not combine these sample sizes or infer causal effects from the association.
- **Visualization:** curve reconstructed from reported coefficients, with logarithmic x-spacing approximately covering the Figure 1 data range. No simulated catchment points, confidence band, or unreported raw records. The slider illustrates the fitted association; it is not a stocking recommendation or validated forecast for a new site.

## Acosta et al. (2015)

- Full PMC article reviewed, including Experimental Design, Invasion Success, Figure 1, Tables 1 and S3, and Discussion.
- **Experimental Design:** 21 bottles = 18 factorial microcosms (3 doses × 2 nutrient conditions × 3 replicates) plus 3 unmanipulated controls. Community samples were collected from Lake Texoma, prefiltered at 63 µm and adjusted to 2.3 ppt salinity at 15 °C.
- **Time:** experimental day 8 is the inoculation day; final measurement day 15 is seven days later. Do not describe this as 15 days of post-inoculation establishment.
- **Dose precision:** Results reports 64, 643 and 6,430 cells/mL; the Figure 1 caption rounds the middle dose to 640. Absolute initial-cell totals in the prose also contain rounding. The app uses concentration values from Results and notes the caption difference rather than forcing exact consistency across rounded representations.
- **Invasion Success:** high-dose final density = 7,764 ± 1,616 cells/mL, medium = 14 ± 34 cells/mL (mean ± SD, six bottles per dose across nutrient treatments); low-dose cells became undetectable. Undetectable is not treated as exact zero. No detection-limit-derived artificial value is plotted.
- **Table S3:** final concentration GLM, propagule treatment p < 0.001, nutrient term p = 1. This is not a binary establishment regression. Nutrient treatment also altered diversity; it is inappropriate to claim independent manipulation of diversity or proof that diversity never matters.
- **Scope:** authors frame this as freshwater invasion research, but the adjusted experimental salinity must be retained. The test does not establish persistence across years, universal establishment thresholds, or the effect of repeated arrivals.

## Cross-study decisions

Evidence status is attached to a claim and tested endpoint. There is no majority-vote support score, common effect-size axis, or causal arrow asserted as an identified mechanism. The header diagram shows conceptual exposure/endpoint paths only. The three selected papers are not an unbiased sample. The project supplies an interpretable contrast rather than an exhaustive review.

## Reference availability

PMC section anchors and PDF page fragments are supplied with named locators. If an anchor changes, the DOI and publication citation remain available. PDF page-fragment behavior depends on the reader. Korsu & Huusko is linked through a publicly accessible Semantic Scholar copy of the open-access article; its DOI identifies the journal version. Third-party source availability is outside the application’s control.
