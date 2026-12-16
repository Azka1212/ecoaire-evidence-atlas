// Transformations of reported design values / coefficients; no estimated raw data.
export function immigrationRate(individuals, intervalDays) {
  if (!(individuals > 0 && intervalDays > 0))
    throw new RangeError("Positive size and interval required");
  return individuals / intervalDays;
}
export function stockingProbability(individuals, { intercept, coefficient }) {
  if (!(individuals > 0))
    throw new RangeError("Release count must be positive");
  return 1 / (1 + Math.exp(-(intercept + coefficient * Math.log(individuals))));
}
