import type { Order, Risk } from '../types';

const DAY = 864e5;
export const RISK_RANK: Record<Risk, number> = { high: 3, medium: 2, low: 1 };

/** Days the predicted ETA slips past the supplier's promised date. */
export const delayDays = (o: Order) => Math.round((Date.parse(o.eta) - Date.parse(o.promised)) / DAY);

/** Pure + deterministic so it is trivial to unit test. Customs holds add a day of uncertainty. */
export function riskOf(o: Order): Risk {
  if (o.status === 'delivered') return 'low';
  const d = delayDays(o) + (o.status === 'at_customs' ? 1 : 0);
  return d >= 3 ? 'high' : d >= 1 ? 'medium' : 'low';
}

export const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
