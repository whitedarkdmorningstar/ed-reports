"use client";

import { format } from "date-fns";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useHistory } from "./history-provider";

export function DatePicker() {
  const { loading, onDateChange, selectedDate } = useHistory();

  const [open, setOpen] = React.useState<boolean>(false);
  const [today, setToday] = React.useState<Date>();

  React.useEffect(() => {
    setToday(new Date());
  }, []);

  const handleDateChange = async (d: Date | undefined) => {
    if (!d || loading) return;

    const picked = new Date(
      d.getFullYear(),
      d.getMonth(),
      d.getDate(),
      12,
      0,
      0,
    );

    try {
      await onDateChange(picked);
    } catch (error) {
      console.log(error);
    } finally {
      setOpen(false);
    }
  };

  return (
    <Field orientation={"horizontal"} className="mb-4">
      <FieldLabel htmlFor="date-picker-simple" className="flex-none!">
        Report Date
      </FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              id="date-picker-simple"
              disabled={loading}
              className="flex-1 justify-start font-normal"
            >
              {selectedDate ? (
                format(selectedDate, "PPP")
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          }
        />
        <PopoverContent className="w-auto p-0">
          {today !== undefined && (
            <Calendar
              mode="single"
              selected={selectedDate ?? undefined}
              captionLayout="dropdown"
              className="[--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
              onSelect={handleDateChange}
              defaultMonth={selectedDate ?? today}
              disabled={{ after: today }}
            />
          )}
        </PopoverContent>
      </Popover>
    </Field>
  );
}
