"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { useHistory } from "@/hooks/history-provider";
import { DatePicker } from "./date-picker";
import Loading from "./loading";
import Result from "./result";

export default function History() {
  const { data, loading, error, onDelete } = useHistory();

  return (
    <FieldSet className="mx-auto w-full max-w-2xl">
      <DatePicker />
      {loading ? (
        <Loading />
      ) : (
        <Card className="w-full">
          <CardHeader>
            {error ? (
              <CardDescription className="text-destructive">
                {error}
              </CardDescription>
            ) : data === null ? (
              <CardDescription>
                Choose a date to get its report.
              </CardDescription>
            ) : data.length > 0 ? (
              <CardTitle>Found {data.length} data.</CardTitle>
            ) : (
              <CardDescription>
                No report found on selected date.
              </CardDescription>
            )}
          </CardHeader>
          {!error && <Result data={data} handleDelete={onDelete} />}
        </Card>
      )}
    </FieldSet>
  );
}
