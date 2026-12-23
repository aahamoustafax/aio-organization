/** Amounts in CAD. Compare rounded cents before applying the annual rate. */
export function estimateZakat(assets: number[], deductions: number, threshold: number) {
  const cents = (n: number) => Math.round(n * 100);
  if ([...assets, deductions, threshold].some((n) => !Number.isFinite(n) || n < 0 || n > 1e12))
    return null;
  const net = Math.max(0, assets.reduce((s, x) => s + cents(x), 0) - cents(deductions));
  const nisab = cents(threshold);
  return {
    net: net / 100,
    nisab: nisab / 100,
    due: nisab === 0 ? null : net >= nisab ? Math.round(net / 40) / 100 : 0,
  };
}
