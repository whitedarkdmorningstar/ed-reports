"use client";

import { getReportAsync, ReportRecord } from "@/lib/firebase/utils";
import { useEffect, useState } from "react";
import { useHistory } from "./history-provider";

export function useReport(id: string) {
  const {
    data,
    loading: loa,
    error: err,
    onDelete,
    onDateChange,
    selectedDate,
    original,
    setOriginal,
    ...counter
  } = useHistory();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchFromServer = async () => {
      const res = await getReportAsync(id);

      if (res === null) {
        setError("Report data was not found.");
      }
      counter.setCounter(res as ReportRecord);
      setOriginal(res as ReportRecord);
      setError("");
      setLoading(false);
    };

    const fetchData = () => {
      if (data === null) {
        return fetchFromServer();
      }
      const arr = data.filter((e) => e.id === id);

      if (arr.length === 0) {
        return fetchFromServer();
      }

      counter.setCounter(arr[0]);
      setOriginal(arr[0]);
      setError("");
      setLoading(false);
    };

    fetchData();
  }, [id, data, counter.setCounter]);

  return { loading, error, ...counter };
}
