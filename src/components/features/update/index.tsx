"use client";

import ErrorScreen from "@/components/layout/screen/error-screen";
import LoadingScreen from "@/components/layout/screen/loading-screen";
import { useReport } from "@/hooks/use-report";
import Counter from "../coutner";

export default function Update({ id }: { id: string }) {
  const { loading, error, ...counter } = useReport(id);

  if (loading) {
    return <LoadingScreen />;
  }

  if (Boolean(error)) {
    return <ErrorScreen description={error} />;
  }

  return <Counter counter={{ ...(counter as any) }} />;
}
