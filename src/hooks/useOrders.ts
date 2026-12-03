import { useCallback, useEffect, useReducer } from 'react';
import { fetchOrders, saveOrder } from '../api';
import type { Order } from '../types';

interface State { phase: 'loading' | 'ready' | 'error'; orders: Order[]; error?: string }
type Action =
  | { t: 'load' }
  | { t: 'ok'; orders: Order[] }
  | { t: 'fail'; error: string }
  | { t: 'patch'; id: string; patch: Partial<Order> }
  | { t: 'restore'; order: Order };

const replace = (orders: Order[], id: string, fn: (o: Order) => Order) => orders.map((o) => (o.id === id ? fn(o) : o));

export function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'load': return { phase: 'loading', orders: [] };
    case 'ok': return { phase: 'ready', orders: a.orders };
    case 'fail': return { phase: 'error', orders: [], error: a.error };
    case 'patch': return { ...s, orders: replace(s.orders, a.id, (o) => ({ ...o, ...a.patch })) };
    case 'restore': return { ...s, orders: replace(s.orders, a.order.id, () => a.order) };
  }
}

export function useOrders() {
  const [state, dispatch] = useReducer(reducer, { phase: 'loading', orders: [] });

  const load = useCallback(() => {
    dispatch({ t: 'load' });
    fetchOrders().then((orders) => dispatch({ t: 'ok', orders }), (e: Error) => dispatch({ t: 'fail', error: e.message }));
  }, []);
  useEffect(load, [load]);

  /** Optimistic update: UI changes immediately, rolls back if the (simulated) save fails. */
  const update = useCallback(async (order: Order, patch: Partial<Order>) => {
    dispatch({ t: 'patch', id: order.id, patch });
    try { await saveOrder(order.id, patch); return true; }
    catch { dispatch({ t: 'restore', order }); return false; }
  }, []);

  return { ...state, reload: load, update };
}
