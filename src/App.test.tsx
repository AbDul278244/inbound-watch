import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('<App />', () => {
  it('searches and shows the empty state', async () => {
    render(<App />);
    expect(await screen.findByRole('table')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('searchbox', { name: /search orders/i }), 'zzzz');
    expect(screen.getByText(/no orders match/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('filters by risk from the summary', async () => {
    render(<App />);
    await screen.findByRole('table');
    await userEvent.click(screen.getByRole('button', { name: /high risk/i }));
    expect(screen.getAllByRole('cell', { name: 'high' }).length).toBeGreaterThan(0);
    expect(screen.queryAllByRole('cell', { name: 'low' })).toHaveLength(0);
  });

  it('escalates an order from the detail view', async () => {
    render(<App />);
    await screen.findByRole('table');
    await userEvent.click(screen.getAllByRole('button', { name: /^open po-/i })[0]);
    await userEvent.click(screen.getByRole('button', { name: /escalate to supplier/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/escalated/i);
  });
});
