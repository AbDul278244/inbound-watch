import type { Order } from '../types';
import type { Query, SortKey } from '../lib/query';
import { delayDays, money, riskOf } from '../lib/risk';

export const STATUS_LABEL: Record<Order['status'], string> = {
  in_transit: 'In transit', delayed: 'Delayed', at_customs: 'At customs', escalated: 'Escalated', delivered: 'Delivered',
};

type Col = { key: SortKey; label: string };
const RISK: Col = { key: 'risk', label: 'Risk' };
const SUPPLIER: Col = { key: 'supplier', label: 'Supplier' };
const PROMISED: Col = { key: 'promised', label: 'Promised' };
const VALUE: Col = { key: 'value', label: 'Value' };

interface Props { rows: Order[]; query: Query; onSort: (k: SortKey) => void; onOpen: (id: string) => void }

export function OrderTable({ rows, query, onSort, onOpen }: Props) {
  const aria = (k: SortKey) => (query.sort === k ? (query.dir === 'asc' ? 'ascending' : 'descending') : 'none');
  const th = (c: Col) => <Th c={c} aria={aria(c.key)} onSort={onSort} />;
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Purchase orders">
      <table>
        <thead>
          <tr>
            {th(RISK)}{th(SUPPLIER)}
            <th scope="col">Order</th>
            {th(PROMISED)}
            <th scope="col">Slip</th>
            <th scope="col">Status</th>
            {th(VALUE)}
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => {
            const r = riskOf(o), d = delayDays(o);
            return (
              <tr key={o.id}>
                <td><span className={`pill ${r}`}>{r}</span></td>
                <td>{o.supplier}</td>
                <td><button className="link" onClick={() => onOpen(o.id)} aria-label={`Open ${o.id}, ${o.item}`}>{o.id}</button> <span className="muted">{o.item}</span></td>
                <td>{o.promised}</td>
                <td>{d > 0 ? `+${d} d` : '—'}</td>
                <td>{STATUS_LABEL[o.status]}</td>
                <td className="num">{money(o.value)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Th({ c, aria, onSort }: { c: Col; aria: 'ascending' | 'descending' | 'none'; onSort: (k: SortKey) => void }) {
  return (
    <th scope="col" aria-sort={aria}>
      <button className="sort" onClick={() => onSort(c.key)}>{c.label}{aria === 'ascending' ? ' ▲' : aria === 'descending' ? ' ▼' : ''}</button>
    </th>
  );
}
