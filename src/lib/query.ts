import type { Order, Risk } from '../types';
import { RISK_RANK, delayDays, riskOf } from './risk';

export type SortKey = 'risk' | 'promised' | 'value' | 'supplier';
export interface Query { q: string; risk: Risk | 'all'; sort: SortKey; dir: 'asc' | 'desc' }
export const DEFAULT_QUERY: Query = { q: '', risk: 'all', sort: 'risk', dir: 'desc' };

const sortValue = (o: Order, k: SortKey): number | string =>
  k === 'risk' ? RISK_RANK[riskOf(o)] * 100 + delayDays(o)
  : k === 'promised' ? Date.parse(o.promised)
  : k === 'value' ? o.value
  : o.supplier;

export function applyQuery(orders: Order[], { q, risk, sort, dir }: Query): Order[] {
  const needle = q.trim().toLowerCase();
  const rows = orders.filter(
    (o) =>
      (risk === 'all' || riskOf(o) === risk) &&
      (!needle || `${o.id} ${o.supplier} ${o.item} ${o.lane}`.toLowerCase().includes(needle)),
  );
  const sign = dir === 'asc' ? 1 : -1;
  return rows.sort((a, b) => {
    const x = sortValue(a, sort), y = sortValue(b, sort);
    return sign * (typeof x === 'number' ? x - (y as number) : x.localeCompare(String(y)));
  });
}
