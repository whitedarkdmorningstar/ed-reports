"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EDCounterLabel } from "@/constants/counter/counter.schema";
import { CounterContext } from "@/hooks/use-counter";
import { cn } from "cn";
import { useCallback, useMemo } from "react";

interface EDCounterProps extends EDCounterLabel {
  increment: CounterContext["increment"];
  counter: CounterContext["counter"];
}

export default function EDCounter(props: EDCounterProps) {
  const handleIncrement = useCallback(() => {
    props.increment(props.value);
  }, [props.increment]);

  const currentCount = useMemo(
    () => props.counter.edOut[props.value],
    [props.counter.edOut],
  );

  return (
    <div className={"relative inline-flex"}>
      <Button
        onClick={handleIncrement}
        className={cn(
          "w-full",
          !(
            props.value === "ABSCOND" ||
            props.value === "ICU" ||
            props.value === "DEATH"
          ) && "bg-sky-600/40!",
        )}
        variant={
          props.value === "ABSCOND" ||
          props.value === "ICU" ||
          props.value === "DEATH"
            ? "destructive"
            : "outline"
        }
      >
        {props.label}
      </Button>
      {currentCount > 0 && (
        <Badge
          className={cn(
            "absolute end-0 top-0 translate-x-1/3 -translate-y-1/3",
          )}
          variant={"secondary"}
        >
          {currentCount}
        </Badge>
      )}
    </div>
  );
}
