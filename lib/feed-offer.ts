export const feedPriceUgxPerKg = 3500;
export const minimumFeedOrderKg = 1000;

export function feedOrderTotal(kg: number): number | null {
  if (!Number.isFinite(kg) || kg < minimumFeedOrderKg) return null;
  const total = kg * feedPriceUgxPerKg;
  return Number.isFinite(total) ? total : null;
}
