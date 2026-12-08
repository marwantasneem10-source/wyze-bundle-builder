import React from 'react';
import ProductCard from './ProductCard';

const renderStepIcon = (iconType) => {
  switch (iconType) {
    case 'camera':
      return (
        <svg
          className="step-header-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <circle cx="12" cy="12" r="3" />
          <path d="M16.5 8.5h.01" strokeLinecap="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg
          className="step-header-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M12 3l7 3.2v5.8c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6.2L12 3z" />
        </svg>
      );
    case 'sensor':
      return (
        <svg
          className="step-header-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="14" r="2" />
          <path d="M8.5 10.5a5 5 0 0 1 7 0" strokeLinecap="round" />
          <path d="M5.5 7.5a9.5 9.5 0 0 1 13 0" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg
          className="step-header-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="4" height="4" rx="1" />
          <rect x="10" y="4" width="4" height="4" rx="1" />
          <rect x="16" y="4" width="4" height="4" rx="1" />
          <rect x="4" y="10" width="4" height="4" rx="1" />
          <rect x="10" y="10" width="4" height="4" rx="1" />
          <rect x="16" y="10" width="4" height="4" rx="1" />
          <rect x="4" y="16" width="4" height="4" rx="1" />
          <rect x="10" y="16" width="4" height="4" rx="1" />
        </svg>
      );
  }
};

export default function StepAccordion({
  step,
  totalSteps,
  isOpen,
  onToggle,
  onNext,
  selections,
  onUpdateQuantity,
  onLearnMore,
}) {
  const selectedCount = step.products.filter((product) => {
    if (product.hasVariants) {
      return product.variants.some(
        (variant) => (selections[`${product.id}:${variant.id}`] || 0) > 0
      );
    }
    return (selections[`${product.id}:default`] || 0) > 0;
  }).length;

  return (
    <div className={`accordion-step ${isOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="accordion-header"
      >
        <div>
          <div className="step-eyebrow">
            STEP {step.stepNumber} OF {totalSteps}
          </div>
          <div className="step-title-row">
            {renderStepIcon(step.icon)}
            <span className="step-title">{step.title}</span>
          </div>
        </div>

        <div className="accordion-meta">
          {isOpen && (
            <span className="selected-counter">{selectedCount} selected</span>
          )}
          <svg
            className={`chevron-icon ${isOpen ? 'is-open' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="accordion-body">
          <div className="products-grid">
            {step.products.map((product, idx) => {
              const isLastOdd =
                step.products.length % 2 === 1 && idx === step.products.length - 1;

              return (
                <div
                  key={product.id}
                  className={`products-grid-item ${isLastOdd ? 'is-last-odd' : ''}`}
                >
                  <ProductCard
                    product={product}
                    selections={selections}
                    onUpdateQuantity={onUpdateQuantity}
                    onLearnMore={onLearnMore}
                  />
                </div>
              );
            })}
          </div>

          {step.nextLabel && (
            <div className="next-step-row">
              <button
                type="button"
                onClick={onNext}
                className="next-step-btn"
              >
                {step.nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}