"use client";

import { APP } from "@/constants/app.config";
import { getDutyDateTime } from "@/lib/helpers/get-duty-datetime";
import { usePathname } from "next/navigation";
import { useCallback } from "react";
import { useHistory } from "./history-provider";
import { useCounter } from "./use-counter";

export function useDuty(): null | string {
  const pathname = usePathname();
  const { selectedDate, counter } = useHistory();
  const { date } = useCounter();

  const getDuty = useCallback((d: Date | null) => {
    if (!d) return null;

    const { date, time } = getDutyDateTime(d);
    return `${date} (${time})`;
  }, []);

  if (pathname === APP.HOME.path || pathname === APP.RESULT.path) {
    return getDuty(date);
  }

  if (pathname === APP.HISTORY.path) {
    return getDuty(selectedDate);
  }

  if (
    pathname.startsWith(APP.UPDATE.path) ||
    pathname.startsWith(APP.RESULT.path)
  ) {
    return `${counter?.date} (${counter?.time})`;
  }

  return null;
}
