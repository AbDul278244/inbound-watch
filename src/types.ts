export type Status = 'in_transit' | 'delayed' | 'at_customs' | 'escalated' | 'delivered';
export type Risk = 'high' | 'medium' | 'low';

export interface Order {
  id: string;
  supplier: string;
  item: string;
  lane: string;
  carrier: string;
  qty: number;
  value: number;
  promised: string; // ISO date the supplier committed to
  eta: string; // ISO date the carrier currently predicts
  status: Status;
  notes: string[];
}
