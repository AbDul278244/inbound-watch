import { useMemo, useState } from 'react';
import { useOrders } from './hooks/useOrders';
import { DEFAULT_QUERY, applyQuery, type Query, type SortKey } from './lib/query';
import { Summary } from './components/Summary';
import { OrderTable } from './components/OrderTable';
import { OrderDetail } from './components/OrderDetail';
import { Empty, ErrorState, Loading } from './components/States';

export default function App() {
  const { phase, orders, error, reload, update } = useOrders();
  const [query, setQuery] = useState<Query>(DEFAULT_QUERY);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const rows = useMemo(() => applyQuery(orders, query), [orders, query]);
  const selected = orders.find((o) => o.id === openId);

  const onSort = (sort: SortKey) =>
    setQuery((q) => ({ ...q, sort, dir: q.sort === sort && q.dir === 'desc' ? 'asc' : 'desc' }));

  async function onAct(kind: 'escalate' | 'deliver') {
    if (!selected) return;
    const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const patch = kind === 'escalate'
      ? { status: 'escalated' as const, notes: [...selected.notes, `${stamp} Escalated to ${selected.supplier}`] }
      : { status: 'delivered' as const, notes: [...selected.notes, `${stamp} Marked delivered`] };
    const ok = await update(selected, patch);
    setToast(ok ? `${selected.id} ${kind === 'escalate' ? 'escalated' : 'marked delivered'}.` : `Couldn’t update ${selected.id}. Your change was undone.`);
  }

  return (
    <main className="app">
      <header className="top">
        <h1>Inbound Watch</h1>
        <p>Purchase orders from your suppliers that are likely to arrive late.</p>
      </header>

      {phase === 'loading' && <Loading />}
      {phase === 'error' && <ErrorState message={error} onRetry={reload} />}
      {phase === 'ready' && (
        <>
          <Summary orders={orders} active={query.risk} onPick={(risk) => setQuery((q) => ({ ...q, risk }))} />
          <div className="toolbar">
            <label htmlFor="search">Search orders</label>
            <input id="search" type="search" placeholder="Supplier, PO number, item or lane" value={query.q} onChange={(e) => setQuery((q) => ({ ...q, q: e.target.value }))} />
            <p className="muted" aria-live="polite">{rows.length} of {orders.length} orders</p>
          </div>
          {rows.length ? <OrderTable rows={rows} query={query} onSort={onSort} onOpen={setOpenId} /> : <Empty onReset={() => setQuery(DEFAULT_QUERY)} />}
        </>
      )}

      {selected && <OrderDetail order={selected} onClose={() => setOpenId(null)} onAct={onAct} />}
      <div role="status" className="toast">{toast}</div>
    </main>
  );
}
