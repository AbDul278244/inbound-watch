import { riskOf, delayDays } from './risk';
import type { Order } from '../types';

const base: Order = { id: 'PO-1', supplier: 'S', item: 'i', lane: 'a → b', carrier: 'c', qty: 1, value: 1,
  promised: '2026-01-10', eta: '2026-01-10', status: 'in_transit', notes: [] };

describe('riskOf', () => {
  it('is low when on time', () => expect(riskOf(base)).toBe('low'));
  it('is medium for a 1-2 day slip', () => expect(riskOf({ ...base, eta: '2026-01-12' })).toBe('medium'));
  it('is high for a 3+ day slip', () => {
    expect(delayDays({ ...base, eta: '2026-01-13' })).toBe(3);
    expect(riskOf({ ...base, eta: '2026-01-13' })).toBe('high');
  });
  it('treats customs holds as extra uncertainty', () => expect(riskOf({ ...base, status: 'at_customs', eta: '2026-01-12' })).toBe('high'));
  it('is low once delivered', () => expect(riskOf({ ...base, eta: '2026-02-01', status: 'delivered' })).toBe('low'));
});
