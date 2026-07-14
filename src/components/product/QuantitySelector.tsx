"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
  label = "Quantity",
}: QuantitySelectorProps) {
  function decrease() {
    onChange(Math.max(min, quantity - 1));
  }

  function increase() {
    onChange(Math.min(max, quantity + 1));
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = parseInt(e.target.value, 10);
    if (Number.isNaN(value)) return;
    onChange(Math.min(max, Math.max(min, value)));
  }

  return (
    <div>
      <span className="block text-sm font-semibold text-choc-800 mb-1.5">{label}</span>
      <div
        className="inline-flex items-center gap-1 border-2 border-beige-dark rounded-full p-1"
        role="group"
        aria-label={label}
      >
        <button
          type="button"
          onClick={decrease}
          disabled={quantity <= min}
          className="p-2 rounded-full text-choc-800 hover:bg-beige disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>
        <input
          type="number"
          inputMode="numeric"
          value={quantity}
          onChange={handleInputChange}
          min={min}
          max={max}
          className="w-12 text-center bg-transparent font-semibold text-choc-900 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          aria-label={`${label} value`}
        />
        <button
          type="button"
          onClick={increase}
          disabled={quantity >= max}
          className="p-2 rounded-full text-choc-800 hover:bg-beige disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
