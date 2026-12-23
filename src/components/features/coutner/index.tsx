"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import {
  ED_COUNTER_LABELS,
  TOTAL_COUNTER_LABELS,
} from "@/constants/counter/counter.labels";
import { CounterContext } from "@/hooks/use-counter";
import { Suspense } from "react";
import EDCounter from "./ed-counter";
import Header from "./header";
import { TotalCategories, TotalCounter } from "./total-counter";

export default function Counter({ counter }: { counter: CounterContext }) {
  return (
    <FieldSet className="mx-auto w-full flex-1 lg:max-w-2xl">
      <Suspense fallback={<div />}>
        <Header {...counter} />
      </Suspense>
      <FieldGroup>
        <div className="grid grid-cols-1 gap-4">
          <Card>
            <CardContent>
              <div className={"flex flex-col gap-4"}>
                {TOTAL_COUNTER_LABELS.map((e) => (
                  <TotalCounter
                    counter={counter.counter}
                    increment={counter.increment}
                    {...e}
                    key={e.value}
                  />
                ))}
                <TotalCounter
                  counter={counter.counter}
                  increment={counter.increment}
                  value={"ED"}
                  label={"ED"}
                />
                <Separator />
                <div className="grid grid-cols-3 gap-4">
                  {ED_COUNTER_LABELS.map((e) => (
                    <EDCounter
                      counter={counter.counter}
                      increment={counter.increment}
                      {...e}
                      key={e.value}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <TotalCategories total={counter.counter.total} />
            </CardContent>
          </Card>
        </div>
      </FieldGroup>
    </FieldSet>
  );
}
