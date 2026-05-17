// ============================================================
// StationaryItem.ts
// Interface: Common contract for all stationary item classes.
// Every class must implement the totalCost() operation.
// Decorator Pattern - Component Interface
// ============================================================

export interface StationaryItem {
  /**
   * Returns the total cost of the stationary item
   * based on quantity selected.
   * @param quantity - Number of units selected
   */
  totalCost(quantity: number): number;

  /**
   * Returns the name of the stationary item
   */
  getName(): string;

  /**
   * Returns the unit price of the stationary item (in NZD)
   */
  getUnitPrice(): number;
}
