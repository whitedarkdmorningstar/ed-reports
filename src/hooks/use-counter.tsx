"use client";

import { DEFAULT_COUNTER } from "@/constants/counter/counter.labels";
import {
  Category,
  Counter,
  EDCounter,
  TotalCounter,
} from "@/constants/counter/counter.schema";
import { useCallback, useState } from "react";
import { useDate } from "./use-date";
import { usePreventUnload } from "./use-prevent-unload";

const MAX_UNDO_STEPS = 5;

export interface CounterContext<T extends Counter = Counter> {
  date: Date | null;
  canUndo: boolean;
  canRedo: boolean;
  undoCount: number;
  redoCount: number;
  counter: T;
  increment: (
    key: keyof TotalCounter | keyof EDCounter,
    category?: keyof Category,
  ) => void;
  undo: () => void;
  redo: () => void;
  setCounter: React.Dispatch<React.SetStateAction<T>>;
  reset: () => void;
}

export function useCounter<T extends Counter = Counter>(
  defaultDate?: Date | null,
  initialCounter?: T,
): CounterContext<T> {
  const seed = (initialCounter ?? DEFAULT_COUNTER) as T;

  const [history, setHistory] = useState<T[]>([]);
  const [redoStack, setRedoStack] = useState<T[]>([]);
  const [counter, setCounter] = useState<T>(seed);
  const date = useDate();
  usePreventUnload(history.length !== 0);

  const increment = useCallback(
    (key: keyof TotalCounter | keyof EDCounter, category?: keyof Category) => {
      setHistory((prevHistory) => [
        ...prevHistory.slice(-(MAX_UNDO_STEPS - 1)),
        counter,
      ]);
      setRedoStack([]);

      if (category) {
        setCounter((prev) => ({
          ...prev,
          total: {
            ...prev.total,
            [key]: {
              ...prev.total[key as keyof TotalCounter],
              [category]: prev.total[key as keyof TotalCounter][category] + 1,
            },
          },
        }));
      } else {
        setCounter((prev) => ({
          ...prev,
          edOut: {
            ...prev.edOut,
            [key]: prev.edOut[key as keyof EDCounter] + 1,
          },
        }));
      }
    },
    [counter],
  );

  const undo = useCallback(() => {
    if (history.length === 0) return;

    const previousCounter = history[history.length - 1];
    setRedoStack((prevRedo) => [...prevRedo, counter]);
    setHistory((prevHistory) => prevHistory.slice(0, -1));
    setCounter(previousCounter);
  }, [counter, history]);

  const redo = useCallback(() => {
    if (redoStack.length === 0) return;

    const nextCounter = redoStack[redoStack.length - 1];
    setHistory((prevHistory) => [
      ...prevHistory.slice(-(MAX_UNDO_STEPS - 1)),
      counter,
    ]);
    setRedoStack((prevRedo) => prevRedo.slice(0, -1));
    setCounter(nextCounter);
  }, [counter, redoStack]);

  const resetCounter = useCallback(() => {
    setCounter(seed);
    setHistory([]);
    setRedoStack([]);
  }, [seed]);

  return {
    date: defaultDate ?? date,
    canUndo: history.length > 0,
    canRedo: redoStack.length > 0,
    undoCount: history.length,
    redoCount: redoStack.length,
    counter,
    increment,
    undo,
    redo,
    reset: resetCounter,
    setCounter,
  };
}
