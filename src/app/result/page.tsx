import TodayResult from "@/components/features/result/today-result";
import { APP } from "@/constants/app.config";
import { Metadata } from "next";

export const metadata: Metadata = APP.RESULT.metadata;

export default function Page() {
  return <TodayResult />;
}
