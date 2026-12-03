import type { Order, Risk } from '../types';
import { money, riskOf } from '../lib/risk';

const LEVELS: Risk[] = ['high', 'medium', 'low'];

interface Props { orders: Order[]; active: Risk | 'all'; onPick: (r: Risk | 'all') => void }

export function Summary({ orders, active, onPick }: Props) {
  const open = orders.filter((o) => o.status !== 'delivered');
  const by = (r: Risk) => open.filter((o) => riskOf(o) === r);
  const atRisk = [...by('high'), ...by('medium')].reduce((sum, o) => sum + o.value, 0);

  return (
    <section aria-label="Risk summary" className="summary">
      <div className="kpis">
        {LEVELS.map((r) => (
          <button key={r} className={`kpi ${r}`} aria-pressed={active === r} onClick={() => onPick(active === r ? 'all' : r)}>
            <strong>{by(r).length}</strong> {r} risk
          </button>
        ))}
        <p className="kpi-value"><strong>{money(atRisk)}</strong> in orders at high or medium risk</p>
      </div>
      <div className="bar" role="img" aria-label={LEVELS.map((r) => `${by(r).length} ${r}`).join(', ') + ' of ' + open.length + ' open orders'}>
        {LEVELS.map((r) => <span key={r} className={r} style={{ flexGrow: by(r).length }} />)}
      </div>
    </section>
  );
}
