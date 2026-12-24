import { useState, useCallback } from 'react';
import { deepClone } from '../utils/helpers';

/**
 * Generic undo/redo history hook for the Footer Customization Editor.
 */
export function useHistory(initialState, maxHistory = 40) {
  const [history, setHistory] = useState(() => ({
    past: [],
    present: deepClone(initialState),
    future: [],
  }));

  const set = useCallback(
    (nextStateOrUpdater, { record = true } = {}) => {
      setHistory((prev) => {
        const next =
          typeof nextStateOrUpdater === 'function'
            ? nextStateOrUpdater(prev.present)
            : nextStateOrUpdater;
        const clonedNext = deepClone(next);

        if (!record) {
          return { ...prev, present: clonedNext };
        }

        const nextPast = [...prev.past, deepClone(prev.present)];
        if (nextPast.length > maxHistory) {
          nextPast.shift();
        }
        return {
          past: nextPast,
          present: clonedNext,
          future: [],
        };
      });
    },
    [maxHistory]
  );

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      const nextPast = prev.past.slice(0, -1);
      return {
        past: nextPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      const nextFuture = prev.future.slice(1);
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: nextFuture,
      };
    });
  }, []);

  const reset = useCallback((nextInitial) => {
    setHistory({
      past: [],
      present: deepClone(nextInitial),
      future: [],
    });
  }, []);

  return {
    state: history.present,
    set,
    undo,
    redo,
    reset,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    historyDepth: history.past.length,
  };
}
