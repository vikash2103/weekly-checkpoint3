// ============================================================
// QuantityDecorator.ts
// Decorator Class: Wraps a StationaryItem and dynamically
// updates the total cost based on quantity.
// Decorator Pattern - Concrete Decorator
// ============================================================

import { StationaryItem } from "./StationaryItem";

export class QuantityDecorator implements StationaryItem {
  // The wrapped stationary item (component being decorated)
  private item: StationaryItem;
  private quantity: number;

  constructor(item: StationaryItem, quantity: number) {
    this.item = item;
    this.quantity = quantity;
  }

  getName(): string {
    return this.item.getName();
  }

  getUnitPrice(): number {
    return this.item.getUnitPrice();
  }

  // Dynamically calculates cost using the wrapped item's totalCost()
  totalCost(quantity: number = this.quantity): number {
    return this.item.totalCost(quantity);
  }

  // Update quantity dynamically (supports real-time cost updates)
  setQuantity(quantity: number): void {
    this.quantity = quantity;
  }

  getQuantity(): number {
    return this.quantity;
  }
}
