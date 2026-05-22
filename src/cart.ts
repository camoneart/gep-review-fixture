export interface CartItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

export function subtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function itemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Apply a percentage discount to an amount and return the discounted total.
 *
 * Upstream promo codes have occasionally sent out-of-range values (e.g. 150
 * during a misconfigured sale), which would otherwise produce a negative
 * total, so the percentage is clamped into [0, 100] before being applied.
 */
export function applyPercentageDiscount(amount: number, percent: number): number {
  const clamped = Math.min(Math.max(percent, 0), 100);
  return amount * (1 - clamped / 100);
}
