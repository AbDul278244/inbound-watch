import { useEffect, useRef } from 'react';
import type { Order } from '../types';
import { delayDays, money, riskOf } from '../lib/risk';
import { STATUS_LABEL } from './OrderTable';

interface Props { order: Order; onClose: () => void; onAct: (kind: 'escalate' | 'deliver') => void }

/** Native <dialog>: gives us focus trapping, Esc to close and inert background for free. */
export function OrderDetail({ order, onClose, onAct }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const d = ref.current!;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    return () => trigger?.focus?.();
  }, []);

  const r = riskOf(order), d = delayDays(order);
  const closed = order.status === 'delivered';
  return (
    <dialog ref={ref} className="detail" aria-labelledby="detail-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <header>
        <h2 id="detail-title">{order.id} · {order.item}</h2>
        <button onClick={onClose} aria-label="Close details">✕</button>
      </header>
      <p><span className={`pill ${r}`}>{r} risk</span> {STATUS_LABEL[order.status]}{d > 0 && ` · arriving ${d} days after the promised date`}</p>
      <dl>
        <dt>Supplier</dt><dd>{order.supplier}</dd>
        <dt>Lane</dt><dd>{order.lane} via {order.carrier}</dd>
        <dt>Quantity</dt><dd>{order.qty.toLocaleString()} units · {money(order.value)}</dd>
        <dt>Promised</dt><dd>{order.promised}</dd>
        <dt>Carrier ETA</dt><dd>{order.eta}</dd>
      </dl>
      <h3>Activity</h3>
      <ul>{order.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      <div className="actions">
        <button className="primary" disabled={closed || order.status === 'escalated'} onClick={() => onAct('escalate')}>Escalate to supplier</button>
        <button disabled={closed} onClick={() => onAct('deliver')}>Mark delivered</button>
      </div>
    </dialog>
  );
}
