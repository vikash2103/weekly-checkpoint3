// ============================================================
// StationaryItems.ts
// Concrete Classes: Each stationary item implements StationaryItem interface.
// Decorator Pattern - Concrete Components
// Each class provides its own unit price and calculates total cost.
// ============================================================

import { StationaryItem } from "./StationaryItem";

// ----------------------------------------------------------
// ExerciseBooks Class
// Unit Price: NZD $30
// ----------------------------------------------------------
export class ExerciseBooks implements StationaryItem {
  private readonly unitPrice: number = 30;

  getName(): string {
    return "Exercise Books";
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  // Returns total cost based on quantity selected
  totalCost(quantity: number): number {
    return this.unitPrice * quantity;
  }
}

// ----------------------------------------------------------
// Pens Class
// Unit Price: NZD $12
// ----------------------------------------------------------
export class Pens implements StationaryItem {
  private readonly unitPrice: number = 12;

  getName(): string {
    return "Pens";
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  // Returns total cost based on quantity selected
  totalCost(quantity: number): number {
    return this.unitPrice * quantity;
  }
}

// ----------------------------------------------------------
// Pencils Class
// Unit Price: NZD $10
// ----------------------------------------------------------
export class Pencils implements StationaryItem {
  private readonly unitPrice: number = 10;

  getName(): string {
    return "Pencils";
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  // Returns total cost based on quantity selected
  totalCost(quantity: number): number {
    return this.unitPrice * quantity;
  }
}

// ----------------------------------------------------------
// Sharpener Class
// Unit Price: NZD $18
// ----------------------------------------------------------
export class Sharpener implements StationaryItem {
  private readonly unitPrice: number = 18;

  getName(): string {
    return "Sharpener";
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  // Returns total cost based on quantity selected
  totalCost(quantity: number): number {
    return this.unitPrice * quantity;
  }
}

// ----------------------------------------------------------
// GlueSticks Class
// Unit Price: NZD $25
// ----------------------------------------------------------
export class GlueSticks implements StationaryItem {
  private readonly unitPrice: number = 25;

  getName(): string {
    return "Glue Sticks";
  }

  getUnitPrice(): number {
    return this.unitPrice;
  }

  // Returns total cost based on quantity selected
  totalCost(quantity: number): number {
    return this.unitPrice * quantity;
  }
}
