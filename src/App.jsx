import React, { useMemo, useState } from 'react';
import bundleData from './Data/bundleData.json';
import { useBundleState } from './hooks/useBundleState';
import StepAccordion from './components/StepAccordion';
import ReviewPanel from './components/ReviewPanel';

export default function App() {
  const {
    selections,
    openStepId,
    setOpenStepId,
    updateQuantity,
    saveSystemForLater,
    savedSuccess,
  } = useBundleState(bundleData.initialSelections, bundleData.steps[0].id);

  const [learnMoreProduct, setLearnMoreProduct] = useState(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  const lineItems = useMemo(() => {
    const list = [];

    bundleData.steps.forEach((step) => {
      step.products.forEach((product) => {
        if (product.hasVariants && product.variants?.length > 0) {
          product.variants.forEach((variant) => {
            const key = `${product.id}:${variant.id}`;
            const qty = selections[key] || 0;
            if (qty > 0) {
              list.push({
                key,
                productId: product.id,
                variantId: variant.id,
                variantLabel: variant.label,
                category: product.category,
                name: product.name,
                price: product.price,
                compareAtPrice: product.compareAtPrice,
                isFree: product.isFree || false,
                billingSuffix: product.billingSuffix || '',
                image: product.image,
                quantity: qty,
              });
            }
          });
        } else {
          const key = `${product.id}:default`;
          const qty = selections[key] || 0;
          if (qty > 0) {
            list.push({
              key,
              productId: product.id,
              variantId: 'default',
              variantLabel: null,
              category: product.category,
              name: product.name,
              price: product.price,
              compareAtPrice: product.compareAtPrice,
              isFree: product.isFree || false,
              billingSuffix: product.billingSuffix || '',
              image: product.image,
              quantity: qty,
            });
          }
        }
      });
    });

    return list;
  }, [selections]);

  return (
    <div className="page-shell">
      <main className="bundle-container">
        <h1 className="mobile-heading">Let&apos;s get started!</h1>

        <div className="bundle-layout">
          <div className="builder-column">
            {bundleData.steps.map((step, index) => {
              const isOpen = openStepId === step.id;
              const nextStep = bundleData.steps[index + 1];

              return (
                <StepAccordion
                  key={step.id}
                  step={step}
                  totalSteps={bundleData.steps.length}
                  isOpen={isOpen}
                  onToggle={() => setOpenStepId(isOpen ? null : step.id)}
                  onNext={() => nextStep && setOpenStepId(nextStep.id)}
                  selections={selections}
                  onUpdateQuantity={updateQuantity}
                  onLearnMore={(product) => setLearnMoreProduct(product)}
                />
              );
            })}
          </div>

          <div className="review-column">
            <ReviewPanel
              lineItems={lineItems}
              shipping={bundleData.shipping}
              onUpdateQuantity={updateQuantity}
              onCheckout={() => setCheckoutModalOpen(true)}
              onSaveForLater={saveSystemForLater}
              savedSuccess={savedSuccess}
            />
          </div>
        </div>
      </main>

      {learnMoreProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setLearnMoreProduct(null)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="product-title">{learnMoreProduct.name}</h3>
            <p className="product-description">{learnMoreProduct.description}</p>
            <div className="next-step-row">
              <button
                type="button"
                onClick={() => setLearnMoreProduct(null)}
                className="next-step-btn"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {checkoutModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutModalOpen(false)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="product-title">Checkout Preview</h3>
            <p className="product-description">
              Your security bundle ({lineItems.length} active line item
              {lineItems.length === 1 ? '' : 's'}) is ready.
            </p>
            <button
              type="button"
              onClick={() => setCheckoutModalOpen(false)}
              className="checkout-btn"
            >
              Continue Editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}