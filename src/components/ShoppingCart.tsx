// ============================================================
// ShoppingCart.tsx
// UI Class: Shopping Cart component that renders checkboxes,
// dropdowns, and total cost display.
// Uses Decorator Pattern to calculate cost dynamically.
// ============================================================

import { useState, useEffect } from "react";
import {
  ExerciseBooks,
  Pens,
  Pencils,
  Sharpener,
  GlueSticks,
} from "../decorator/StationaryItems";
import { QuantityDecorator } from "../decorator/QuantityDecorator";
import { StationaryItem } from "../decorator/StationaryItem";
import "./ShoppingCart.css";

// ----------------------------------------------------------
// Type definition for each cart row in the UI
// ----------------------------------------------------------
interface CartItem {
  id: number;
  item: StationaryItem;       // The concrete stationary item
  decorator: QuantityDecorator; // Decorator wrapping the item
  selected: boolean;           // Checkbox state
  quantity: number;            // Dropdown quantity value
}

// Available quantity options in the dropdown
const QUANTITY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ----------------------------------------------------------
// ShoppingCart Component
// ----------------------------------------------------------
const ShoppingCart: React.FC = () => {
  // Initialise cart items using Decorator Pattern
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      item: new ExerciseBooks(),
      decorator: new QuantityDecorator(new ExerciseBooks(), 1),
      selected: false,
      quantity: 1,
    },
    {
      id: 2,
      item: new Pens(),
      decorator: new QuantityDecorator(new Pens(), 1),
      selected: false,
      quantity: 1,
    },
    {
      id: 3,
      item: new Pencils(),
      decorator: new QuantityDecorator(new Pencils(), 1),
      selected: false,
      quantity: 1,
    },
    {
      id: 4,
      item: new Sharpener(),
      decorator: new QuantityDecorator(new Sharpener(), 1),
      selected: false,
      quantity: 1,
    },
    {
      id: 5,
      item: new GlueSticks(),
      decorator: new QuantityDecorator(new GlueSticks(), 1),
      selected: false,
      quantity: 1,
    },
  ]);

  // Total cost state — updates reactively when items are selected/unselected
  const [totalCost, setTotalCost] = useState<number>(0);
  const [showTotal, setShowTotal] = useState<boolean>(false);

  // ----------------------------------------------------------
  // useEffect: Recalculate total cost whenever selections change
  // This implements dynamic cost update using the decorator
  // ----------------------------------------------------------
  useEffect(() => {
    const newTotal = cartItems
      .filter((row) => row.selected) // Only selected items
      .reduce((sum, row) => {
        // Use the decorator's totalCost() to calculate per-item cost
        return sum + row.decorator.totalCost(row.quantity);
      }, 0);

    setTotalCost(newTotal);
  }, [cartItems]);

  // ----------------------------------------------------------
  // Handle checkbox toggle — select or unselect an item
  // ----------------------------------------------------------
  const handleCheckboxChange = (id: number) => {
    setCartItems((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, selected: !row.selected } : row
      )
    );
    // Auto-show total when items are interacted with
    setShowTotal(true);
  };

  // ----------------------------------------------------------
  // Handle quantity dropdown change
  // Updates decorator and triggers cost recalculation via useEffect
  // ----------------------------------------------------------
  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((row) => {
        if (row.id === id) {
          // Update the decorator's quantity dynamically
          row.decorator.setQuantity(quantity);
          return { ...row, quantity };
        }
        return row;
      })
    );
  };

  // ----------------------------------------------------------
  // Handle "Display Total Cost" button click
  // ----------------------------------------------------------
  const handleDisplayTotal = () => {
    setShowTotal(true);
  };

  // ----------------------------------------------------------
  // Render
  // ----------------------------------------------------------
  return (
    <div className="cart-wrapper">
      {/* Header */}
      <div className="cart-header">
        <div className="store-icon">🛒</div>
        <h1 className="cart-title">Stationary Shop</h1>
        <p className="cart-subtitle">Select items and quantities to calculate your total</p>
      </div>

      {/* Cart Table */}
      <div className="cart-container">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Select</th>
              <th>Item</th>
              <th>Unit Price (NZD)</th>
              <th>Quantity</th>
              <th>Item Total (NZD)</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((row) => (
              <tr
                key={row.id}
                className={`cart-row ${row.selected ? "selected" : ""}`}
              >
                {/* Checkbox to select the item */}
                <td className="center">
                  <input
                    type="checkbox"
                    className="cart-checkbox"
                    checked={row.selected}
                    onChange={() => handleCheckboxChange(row.id)}
                  />
                </td>

                {/* Item name from the concrete class */}
                <td className="item-name">
                  <span className="item-emoji">{getEmoji(row.item.getName())}</span>
                  {row.item.getName()}
                </td>

                {/* Unit price from the concrete class */}
                <td className="center price-cell">
                  ${row.item.getUnitPrice().toFixed(2)}
                </td>

                {/* Quantity dropdown */}
                <td className="center">
                  <select
                    className="qty-dropdown"
                    value={row.quantity}
                    onChange={(e) =>
                      handleQuantityChange(row.id, Number(e.target.value))
                    }
                    disabled={!row.selected}
                  >
                    {QUANTITY_OPTIONS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </td>

                {/* Item total — calculated via Decorator Pattern */}
                <td className="center price-cell item-total">
                  {row.selected
                    ? `$${row.decorator.totalCost(row.quantity).toFixed(2)}`
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Display Total Button */}
        <div className="button-section">
          <button className="display-btn" onClick={handleDisplayTotal}>
            🧾 Display Total Cost
          </button>
        </div>

        {/* Total Cost Display */}
        {showTotal && (
          <div className={`total-section ${totalCost > 0 ? "has-items" : ""}`}>
            <div className="total-label">Total Cost</div>
            <div className="total-amount">
              NZD ${totalCost.toFixed(2)}
            </div>
            {totalCost === 0 && (
              <p className="empty-msg">No items selected yet. Please select items above.</p>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="cart-footer">
        <p>Auckland International Campus — Advanced Application Development</p>
        <p>Weekly Checkpoint 3 | Decorator Pattern</p>
      </div>
    </div>
  );
};

// ----------------------------------------------------------
// Helper: Returns emoji for each item name
// ----------------------------------------------------------
function getEmoji(name: string): string {
  const map: Record<string, string> = {
    "Exercise Books": "📓",
    Pens: "🖊️",
    Pencils: "✏️",
    Sharpener: "🔪",
    "Glue Sticks": "🖇️",
  };
  return map[name] ?? "📦";
}

export default ShoppingCart;
