"use client";

import {
  deleteReportAsync,
  getReportsAsync,
  ReportRecord,
} from "@/lib/firebase/utils";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CounterContext, useCounter } from "./use-counter";

interface HistoryContextValue extends CounterContext<ReportRecord> {
  data: ReportRecord[] | null;
  loading: boolean;
  error: string | null;
  selectedDate: Date | null;
  onDateChange: (date: Date) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  setOriginal: (e: ReportRecord) => void;
  original: ReportRecord | null;
}

const HistoryContext = createContext<HistoryContextValue | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ReportRecord[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const counter = useCounter<ReportRecord>(selectedDate);
  const [original, setOriginal] = useState<ReportRecord | null>(null);

  const fetchForDate = useCallback(async (date: Date) => {
    setLoading(true);
    setError(null);

    try {
      setSelectedDate(new Date(date.getTime()));
      const res = await getReportsAsync(date);
      setData(res);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load report history.";
      setError(message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const onDelete = useCallback(
    async (id: string) => {
      // Remove from current data (if exist)
      setData((prev) => prev!.filter((e) => e.id !== id));
      // Set isDelete true
      await deleteReportAsync(id);
    },
    [setData],
  );

  const value = useMemo<HistoryContextValue>(
    () => ({
      data,
      loading,
      error,
      selectedDate,
      onDateChange: fetchForDate,
      onDelete,
      setOriginal,
      original,
      ...counter,
    }),
    [data, loading, error, selectedDate, fetchForDate, counter],
  );

  return (
    <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>
  );
}

export function useHistory(): HistoryContextValue {
  const ctx = useContext(HistoryContext);
  if (!ctx) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }
  return ctx;
}
