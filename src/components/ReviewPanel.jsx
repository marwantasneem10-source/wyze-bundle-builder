import React from 'react';
import QuantityStepper from './QuantityStepper';

const CATEGORY_ORDER = ['CAMERAS', 'SENSORS', 'ACCESSORIES', 'PLAN'];

const CATEGORY_LABELS = {
  CAMERAS: 'CAMERAS',
  SENSORS: 'SENSORS',
  ACCESSORIES: 'ACCESSORIES',
  PLAN: 'HOME MONITORING PLAN',
};

export default function ReviewPanel({
  lineItems,
  shipping,
  onUpdateQuantity,
  onCheckout,
  onSaveForLater,
  savedSuccess,
}) {
  const groupedItems = CATEGORY_ORDER.reduce((acc, category) => {
    const items = lineItems.filter((item) => item.category === category);
    if (items.length > 0) acc[category] = items;
    return acc;
  }, {});

  const subtotalActive = lineItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const subtotalCompareAt = lineItems.reduce((sum, item) => {
    const compareUnit =
      item.compareAtPrice !== null ? item.compareAtPrice : item.price;
    return sum + compareUnit * item.quantity;
  }, 0);

  const shippingSavings =
    shipping.compareAtPrice > shipping.price
      ? shipping.compareAtPrice - shipping.price
      : 0;

  const totalSavings = Math.max(
    0,
    subtotalCompareAt - subtotalActive + shippingSavings
  );

  const monthlyEstimate = (subtotalActive / 12).toFixed(2);

  return (
    <aside className="review-panel">
      <div className="review-eyebrow">REVIEW</div>
      <h2 className="review-title">Your security system</h2>
      <p className="review-subtitle">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      <div className="review-groups">
        {Object.keys(groupedItems).length === 0 ? (
          <div className="review-line-item">
            <span className="review-subtitle">
              No items selected yet. Choose items on the left to build your bundle.
            </span>
          </div>
        ) : (
          Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="review-category-section">
              <div className="review-category-label">
                {CATEGORY_LABELS[category] || category}
              </div>

              <div className="review-items-list">
                {items.map((item) => {
                  const isPlan = item.category === 'PLAN';
                  const isAccessory = item.category === 'ACCESSORIES';
                  const lineTotal = item.price * item.quantity;
                  const lineCompareTotal =
                    item.compareAtPrice !== null
                      ? item.compareAtPrice * item.quantity
                      : null;

                  return (
                    <div key={item.key} className="review-line-item">
                      <div className="review-line-info">
                        {isPlan ? (
                          <div className="plan-brand-lockup">
                            <span className="plan-shield-box" aria-hidden="true">
                              <svg
                                className="plan-shield-vector"
                                width="17.62"
                                height="21.36"
                                viewBox="0 0 18 22"
                                fill="none"
                              >
                                <path
                                  d="M9 1L16.5 4.2V10.5C16.5 15.6 13.3 19.6 9 21C4.7 19.6 1.5 15.6 1.5 10.5V4.2L9 1Z"
                                  stroke="#0046C7"
                                  strokeWidth="1.2"
                                  fill="#F0F5FF"
                                />
                                <text
                                  x="9"
                                  y="12.5"
                                  textAnchor="middle"
                                  fontSize="4.3"
                                  fontWeight="800"
                                  fill="#0046C7"
                                >
                                  WYZE
                                </text>
                              </svg>
                            </span>
                            <span className="plan-brand-text">
                              <span className="plan-brand-cam">Cam</span>{' '}
                              <span className="plan-brand-unlimited">
                                Unlimited
                              </span>
                            </span>
                          </div>
                        ) : (
                          <>
                            <img
                              src={item.image}
                              alt={item.name}
                              className={`review-line-thumb ${
                                isAccessory ? 'accessory-thumb' : ''
                              }`}
                            />
                            <div
                              className={`review-line-name ${
                                isAccessory ? 'accessory-name' : ''
                              }`}
                            >
                              {item.name}
                              {item.variantLabel && (
                                <span className="review-line-variant">
                                  ({item.variantLabel})
                                </span>
                              )}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="review-line-actions">
                        {!isPlan && (
                          <QuantityStepper
                            compact
                            value={item.quantity}
                            onDecrement={() =>
                              onUpdateQuantity(item.key, item.quantity - 1)
                            }
                            onIncrement={() =>
                              onUpdateQuantity(item.key, item.quantity + 1)
                            }
                          />
                        )}

                        <div className="review-line-price">
                          {lineCompareTotal !== null && (
                            <div
                              className={`review-compare-price ${
                                isPlan ? 'is-muted' : ''
                              }`}
                            >
                              ${lineCompareTotal.toFixed(2)}
                              {item.billingSuffix || ''}
                            </div>
                          )}
                          <div className="review-active-price is-accent">
                            {item.isFree
                              ? 'FREE'
                              : `$${lineTotal.toFixed(2)}${
                                  item.billingSuffix || ''
                                }`}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="shipping-row">
        <div className="review-line-info">
          <div className="shipping-vector-wrap" aria-hidden="true">
            <svg
              className="shipping-vector-icon"
              viewBox="0 0 32 32"
              fill="none"
            >
              <g transform="translate(4.52, 5.44)">
                <svg width="22.67" height="19.94" viewBox="0 0 24 21" fill="none">
                  <path
                    d="M1.5 15.5H3.5M14.5 15.5H17.5M1.5 15.5V4.5C1.5 3.67157 2.17157 3 3 3H13.5C14.3284 3 15 3.67157 15 4.5V15.5M15 7.5H18.8L22.5 11.5V15.5H20.5"
                    stroke="#0AA288"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="5.5"
                    cy="16.5"
                    r="2.5"
                    stroke="#0AA288"
                    strokeWidth="2"
                  />
                  <circle
                    cx="18.5"
                    cy="16.5"
                    r="2.5"
                    stroke="#0AA288"
                    strokeWidth="2"
                  />
                </svg>
              </g>
            </svg>
          </div>
          <span className="review-line-name">{shipping.label}</span>
        </div>

        <div className="review-line-price">
          <div className="review-compare-price is-muted">
            ${shipping.compareAtPrice.toFixed(2)}
          </div>
          <div className="review-active-price is-accent">FREE</div>
        </div>
      </div>

      <div className="summary-box">
        <img
          src="/icons/guarantee.png"
          alt="100% Wyze satisfaction guarantee"
          className="guarantee-img"
        />

        <div className="summary-totals">
          <span className="financing-pill">as low as ${monthlyEstimate}/mo</span>
          <div className="total-row">
            {subtotalCompareAt > subtotalActive && (
              <span className="total-compare">
                ${subtotalCompareAt.toFixed(2)}
              </span>
            )}
            <span className="total-amount">${subtotalActive.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {totalSavings > 0 && (
        <p className="savings-callout">
          Congrats! You&apos;re saving ${totalSavings.toFixed(2)} on your security bundle!
        </p>
      )}

      <button
        type="button"
        onClick={onCheckout}
        disabled={lineItems.length === 0}
        className="checkout-btn"
      >
        Checkout
      </button>

      <div className="save-later-wrap">
        <button
          type="button"
          onClick={onSaveForLater}
          className="save-later-btn"
        >
          {savedSuccess
            ? '✓ System saved! Restored automatically on reload.'
            : 'Save my system for later'}
        </button>
      </div>
    </aside>
  );
}