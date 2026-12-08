import React, { useState } from 'react';
import QuantityStepper from './QuantityStepper';

export default function ProductCard({
  product,
  selections,
  onUpdateQuantity,
  onLearnMore,
}) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.hasVariants && product.variants?.length > 0
      ? product.variants[0].id
      : 'default'
  );

  const totalProductQty = product.hasVariants
    ? product.variants.reduce(
        (sum, variant) => sum + (selections[`${product.id}:${variant.id}`] || 0),
        0
      )
    : selections[`${product.id}:default`] || 0;

  const isSelected = totalProductQty > 0;
  const activeKey = `${product.id}:${selectedVariantId}`;
  const currentQty = selections[activeKey] || 0;

  return (
    <div className={`product-card ${isSelected ? 'is-selected' : ''}`}>
      {product.badge && (
        <div className="badge-row">
          <span className="discount-badge">{product.badge}</span>
        </div>
      )}

      <div className={`product-card-main ${!product.badge ? 'no-badge' : ''}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <div className="product-details">
          <h3 className="product-title">{product.name}</h3>

          <p className="product-description">
            {product.description}{' '}
            <button
              type="button"
              onClick={() => onLearnMore(product)}
              className="learn-more-link"
            >
              Learn More
            </button>
          </p>

          {product.hasVariants && product.variants?.length > 0 && (
            <div className="variants-row">
              {product.variants.map((variant) => {
                const isActive = selectedVariantId === variant.id;

                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`variant-chip ${isActive ? 'is-active' : ''}`}
                  >
                    <span
                      className="variant-swatch"
                      style={{
                        backgroundColor: variant.colorHex,
                        borderColor: variant.borderHex,
                      }}
                    />
                    <span>{variant.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="product-card-footer">
            <QuantityStepper
              value={currentQty}
              onDecrement={() => onUpdateQuantity(activeKey, currentQty - 1)}
              onIncrement={() => onUpdateQuantity(activeKey, currentQty + 1)}
            />

            <div className="price-stack">
              {product.compareAtPrice !== null && (
                <span className="compare-price">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
              <span className="active-price">
                {product.isFree
                  ? 'FREE'
                  : `$${product.price.toFixed(2)}${product.billingSuffix || ''}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}