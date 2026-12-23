import { Counter } from "@/constants/counter/counter.schema";

export function sumValues(obj: Record<string, number>): number {
  return Object.values(obj).reduce((sum, value) => sum + value, 0);
}

export function isEDInOutEqual(counter: Counter): boolean {
  return sumValues(counter.total.ED) === sumValues(counter.edOut);
}
