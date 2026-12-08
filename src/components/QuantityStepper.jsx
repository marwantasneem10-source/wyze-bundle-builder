import React from 'react';

export default function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  compact = false,
}) {
  const isDisabled = value <= 0;

  return (
    <div className="quantity-stepper">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!isDisabled) onDecrement();
        }}
        disabled={isDisabled}
        aria-label="Decrease quantity"
        className={`stepper-btn ${compact ? 'is-compact' : ''}`}
      >
        −
      </button>

      <span className={`stepper-value ${compact ? 'is-compact' : ''}`}>
        {value}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIncrement();
        }}
        aria-label="Increase quantity"
        className={`stepper-btn ${compact ? 'is-compact' : ''}`}
      >
        +
      </button>
    </div>
  );
}