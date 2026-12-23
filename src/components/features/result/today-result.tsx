"use client";

import { useTodayCounter } from "@/hooks/today-counter-provider";
import ResultDisplay from "./result-display";

export default function TodayResult() {
  const { counter } = useTodayCounter();

  return <ResultDisplay counter={counter} />;
}
