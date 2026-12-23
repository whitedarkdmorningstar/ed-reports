import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="flex min-h-120 w-full flex-col items-center justify-center gap-2">
      <Spinner />
      <div>Checking ...</div>
    </div>
  );
}
