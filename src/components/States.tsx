export const Loading = () => (
  <div aria-busy="true" aria-live="polite">
    <p className="muted">Loading orders…</p>
    {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
  </div>
);

export const ErrorState = ({ message, onRetry }: { message?: string; onRetry: () => void }) => (
  <div className="state" role="alert">
    <h2>We couldn’t load your orders</h2>
    <p>{message} Check your connection and try again.</p>
    <button className="primary" onClick={onRetry}>Try again</button>
  </div>
);

export const Empty = ({ onReset }: { onReset: () => void }) => (
  <div className="state">
    <h2>No orders match these filters</h2>
    <p>Try a different supplier or PO number, or clear the risk filter.</p>
    <button onClick={onReset}>Clear filters</button>
  </div>
);
