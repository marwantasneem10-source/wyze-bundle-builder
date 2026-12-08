import { useState, useCallback } from 'react';

const STORAGE_KEY = 'wyze_bundle_builder_saved_v1';

export function useBundleState(initialSelections, defaultStepId) {
  const [selections, setSelections] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.selections === 'object') {
          return parsed.selections;
        }
      }
    } catch (error) {
      console.error('Failed to load saved selections:', error);
    }
    return initialSelections;
  });

  const [openStepId, setOpenStepId] = useState(defaultStepId);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const updateQuantity = useCallback((key, nextQty) => {
    const cleanQty = Math.max(0, Number(nextQty) || 0);
    setSelections((prev) => {
      const next = { ...prev };
      if (cleanQty === 0) {
        delete next[key];
      } else {
        next[key] = cleanQty;
      }
      return next;
    });
    setSavedSuccess(false);
  }, []);

  const saveSystemForLater = useCallback(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selections,
          savedAt: new Date().toISOString(),
        })
      );
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (error) {
      console.error('Failed to save system to localStorage:', error);
    }
  }, [selections]);

  return {
    selections,
    openStepId,
    setOpenStepId,
    updateQuantity,
    saveSystemForLater,
    savedSuccess,
  };
}