import { ReportRecord } from "../firebase/utils";

const TOTAL_KEYS = ["MO", "SO", "GE", "SP", "ED"] as const;
const CATEGORY_KEYS = ["I", "II", "III"] as const;
const ED_OUT_KEYS = [
  "OPD",
  "MO",
  "SO",
  "TRAUMA",
  "NSU_TRAUMA",
  "NSU_NON_TRAUMA",
  "PMFU",
  "ABSCOND",
  "ICU",
  "CICU",
  "CVMU",
  "DEATH",
] as const;

export function hasCounterChanged(
  a: ReportRecord | null,
  b: ReportRecord | null,
): boolean {
  if (a === null || b === null) return true;

  for (const dept of TOTAL_KEYS) {
    for (const tier of CATEGORY_KEYS) {
      if (a.total[dept][tier] !== b.total[dept][tier]) {
        return true;
      }
    }
  }

  for (const key of ED_OUT_KEYS) {
    if (a.edOut[key] !== b.edOut[key]) {
      return true;
    }
  }

  return false;
}
