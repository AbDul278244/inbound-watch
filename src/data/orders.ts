import type { Order, Status } from '../types';

const day = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

// supplier, item, lane, carrier, qty, value, promised (days from today), eta (days from today), status
type Row = [string, string, string, string, number, number, number, number, Status];
const rows: Row[] = [
  ['Kestrel Textiles', 'Organic cotton fabric rolls', 'Mumbai → Rotterdam', 'Maersk', 1200, 48200, 2, 8, 'delayed'],
  ['Brightline Ceramics', 'Glazed tile pallets', 'Morbi → Dubai', 'MSC', 800, 21500, 4, 4, 'in_transit'],
  ['Aurora Packaging', 'Corrugated export cartons', 'Pune → Hamburg', 'Hapag-Lloyd', 5000, 9800, 1, 5, 'at_customs'],
  ['Vedanta Spice Co.', 'Cardamom, 25 kg sacks', 'Kochi → Felixstowe', 'CMA CGM', 300, 37400, 3, 4, 'delayed'],
  ['Nilgiri Tea Estates', 'Loose-leaf black tea', 'Kolkata → Hamburg', 'ONE', 640, 15900, 6, 6, 'in_transit'],
  ['Sundaram Metalworks', 'Brass fittings, 12 mm', 'Jamnagar → Antwerp', 'MSC', 2400, 28700, -1, 3, 'delayed'],
  ['Jaipur Block Prints', 'Hand-block cotton throws', 'Jaipur → Los Angeles', 'Evergreen', 950, 18300, 5, 5, 'in_transit'],
  ['Kestrel Textiles', 'Linen blend bolts', 'Mumbai → Savannah', 'Maersk', 700, 26100, 0, 1, 'in_transit'],
  ['Deccan Leatherworks', 'Vegetable-tanned hides', 'Chennai → Genoa', 'Hapag-Lloyd', 400, 33900, 2, 7, 'at_customs'],
  ['Brightline Ceramics', 'Porcelain dinner sets', 'Morbi → Felixstowe', 'CMA CGM', 600, 24200, -2, -2, 'delivered'],
  ['Aurora Packaging', 'Foam inserts', 'Pune → Rotterdam', 'ONE', 3200, 6400, 7, 7, 'in_transit'],
  ['Konkan Cashew Traders', 'W320 cashew kernels', 'Mangalore → Dubai', 'MSC', 500, 41800, 1, 2, 'escalated'],
  ['Sundaram Metalworks', 'Stainless valve bodies', 'Jamnagar → Houston', 'Maersk', 1500, 52600, 9, 10, 'in_transit'],
  ['Vedanta Spice Co.', 'Turmeric powder, retail packs', 'Kochi → Rotterdam', 'Evergreen', 900, 12700, 4, 4, 'in_transit'],
  ['Deccan Leatherworks', 'Leather tote blanks', 'Chennai → Dubai', 'MSC', 1100, 19600, -3, -1, 'delivered'],
  ['Nilgiri Tea Estates', 'Green tea, 1 kg bags', 'Kolkata → Antwerp', 'ONE', 450, 11200, 0, 4, 'delayed'],
  ['Jaipur Block Prints', 'Printed table runners', 'Jaipur → Felixstowe', 'CMA CGM', 1300, 14900, 3, 3, 'at_customs'],
  ['Konkan Cashew Traders', 'Roasted cashew, retail', 'Mangalore → Hamburg', 'Hapag-Lloyd', 800, 29800, 8, 8, 'in_transit'],
];

export const seedOrders = (): Order[] =>
  rows.map(([supplier, item, lane, carrier, qty, value, p, e, status], i) => ({
    id: `PO-${4100 + i}`, supplier, item, lane, carrier, qty, value,
    promised: day(p), eta: day(e), status,
    notes: [`PO confirmed by ${supplier}`],
  }));
