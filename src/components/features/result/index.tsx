"use client";

import ErrorScreen from "@/components/layout/screen/error-screen";
import LoadingScreen from "@/components/layout/screen/loading-screen";
import { useReport } from "@/hooks/use-report";
import ResultDisplay from "./result-display";

export default function Result({ id }: { id: string }) {
  const { loading, error, counter } = useReport(id);

  if (loading) {
    return <LoadingScreen />;
  }

  if (Boolean(error)) {
    return <ErrorScreen description={error} />;
  }

  return <ResultDisplay counter={counter} />;
}
