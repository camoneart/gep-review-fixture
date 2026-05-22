export interface CartItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function itemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
