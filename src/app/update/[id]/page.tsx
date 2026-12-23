import Update from "@/components/features/update";
import { APP } from "@/constants/app.config";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = APP.UPDATE.metadata;

async function UpdateContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <Update id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UpdateContent params={params} />
    </Suspense>
  );
}
