import History from "@/components/features/history";
import { APP } from "@/constants/app.config";
import { Metadata } from "next";

export const metadata: Metadata = APP.HISTORY.metadata;

export default function Page() {
  return <History />;
}
