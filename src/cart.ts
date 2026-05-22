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

// multiply by tax
export function doTax(x: number): number {
  return x * 0.8;
}

export type PricingRule = (amount: number) => number;

// Manager that can hold any number of pricing rules so we can plug in more later.
export class PricingPluginManager {
  private rules: PricingRule[] = [];

  register(rule: PricingRule): void {
    this.rules.push(rule);
  }

  applyAll(amount: number): number {
    return this.rules.reduce((acc, rule) => rule(acc), amount);
  }
}
