"use client";

import { useTodayCounter } from "@/hooks/today-counter-provider";
import Counter from ".";

export default function TodayCounter() {
  const counter = useTodayCounter();

  return <Counter counter={counter} />;
}
