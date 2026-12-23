"use client";

import { createContext, ReactNode, useContext } from "react";
import { CounterContext, useCounter } from "./use-counter";

const counterContext = createContext<CounterContext | null>(null);

// Provider
export function TodayCounterProvider({ children }: { children: ReactNode }) {
  const value = useCounter();

  return (
    <counterContext.Provider value={value}>{children}</counterContext.Provider>
  );
}

// Hook
export function useTodayCounter() {
  const ctx = useContext(counterContext);
  if (!ctx) {
    throw new Error("useCounter must be used within a CounterProvider");
  }
  return ctx;
}
