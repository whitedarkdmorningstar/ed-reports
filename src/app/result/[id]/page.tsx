import Result from "@/components/features/result";
import { APP } from "@/constants/app.config";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = APP.RESULT.metadata;

async function ResultContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <Result id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div />}>
      <ResultContent params={params} />
    </Suspense>
  );
}
