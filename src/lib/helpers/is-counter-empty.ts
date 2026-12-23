import { TotalCounter } from "@/constants/counter/counter.schema";

export function isCounterEmpty(total: TotalCounter): boolean {
  return Object.values(total).every(
    (category) => category.I === 0 && category.II === 0 && category.III === 0,
  );
}
