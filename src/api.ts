import type { Order } from './types';
import { seedOrders } from './data/orders';

const LATENCY = import.meta.env.MODE === 'test' ? 0 : 700;
const wait = (ms = LATENCY) => new Promise((r) => setTimeout(r, ms));
const flag = (name: string) => new URLSearchParams(location.search).has(name);

let db: Order[] | null = null;

/** Simulated API. Add ?fail=load or ?fail=save to the URL to demo the error paths. */
export async function fetchOrders(): Promise<Order[]> {
  await wait();
  if (new URLSearchParams(location.search).get('fail') === 'load') throw new Error('The orders service did not respond.');
  return (db ??= seedOrders()).map((o) => ({ ...o }));
}

export async function saveOrder(id: string, patch: Partial<Order>): Promise<void> {
  await wait(LATENCY / 2);
  if (new URLSearchParams(location.search).get('fail') === 'save' || flag('failSave')) throw new Error('Save failed');
  db = (db ?? seedOrders()).map((o) => (o.id === id ? { ...o, ...patch } : o));
}
