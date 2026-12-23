import TodayCounter from "@/components/features/coutner/today-counter";
import { APP } from "@/constants/app.config";
import { Metadata } from "next";

export const metadata: Metadata = APP.HOME.metadata;

export default function Page() {
  return <TodayCounter />;
}
