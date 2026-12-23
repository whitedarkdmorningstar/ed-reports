"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { APP } from "@/constants/app.config";
import { useHistory } from "@/hooks/history-provider";
import { CounterContext } from "@/hooks/use-counter";
import {
  ReportRecord,
  saveReportAsync,
  updateReportAsync,
} from "@/lib/firebase/utils";
import { hasCounterChanged } from "@/lib/helpers/has-counter-changed";
import { isCounterEmpty } from "@/lib/helpers/is-counter-empty";
import { isEDInOutEqual } from "@/lib/helpers/is-ed-in-out-equal";
import { useRouter } from "@bprogress/next";
import { ArrowRightIcon, Redo2Icon, Undo2Icon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import ResetWarning from "./reset-warning";

export default function Header(props: CounterContext) {
  const { undo, redo, canRedo, canUndo, counter, date, reset } = props;
  const router = useRouter();
  const pathname = usePathname();
  const { counter: item, original } = useHistory();
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const handleShowResult = useCallback(async () => {
    if (isSaving || isCounterEmpty(counter.total)) return;

    if (!isEDInOutEqual(counter)) {
      toast.add({
        title: "Error!",
        description: "ED In and Out are not equal.",
        type: "error",
      });
      return;
    }

    setIsSaving(true);
    try {
      if (pathname === APP.HOME.path) {
        await saveReportAsync(counter, date ?? new Date());
        router.push(APP.RESULT.path);
      } else {
        const hasChanged = hasCounterChanged(original, counter as ReportRecord);
        if (hasChanged) {
          await updateReportAsync(item.id, counter as ReportRecord);
        }
        router.push(`${APP.RESULT.path}/${item.id}`);
      }
    } catch (error) {
      console.error("Failed to save report:", error);
      toast.add({
        title: "Save failed",
        description: "Could not save changes. Please try again.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }, [counter, date, isSaving, item.id, original, pathname, router]);

  return (
    <div className={"flex flex-row items-center justify-between gap-4"}>
      <Field orientation={"horizontal"}>
        <Button disabled={!canUndo} onClick={undo} variant={"outline"}>
          <Undo2Icon className="hidden" /> Undo
        </Button>
        <Button disabled={!canRedo} onClick={redo} variant={"outline"}>
          <Redo2Icon className="hidden" /> Redo
        </Button>
        <ResetWarning reset={reset} />
      </Field>
      <Button
        onClick={handleShowResult}
        disabled={isCounterEmpty(counter.total) || isSaving}
      >
        Save & Show Result <ArrowRightIcon className="hidden" />
      </Button>
    </div>
  );
}
