// Check if it is morning or evening
// Morning: Today 6 am to 4 pm (But will count from 10 am to 7 pm)
// Evening: Today 4 pm to next day 6 am (But will count from 7 pm to 10 am)

import { format } from "date-fns";

export type DutyTime = "morning" | "evening";

export type DutyDateTime = {
  time: DutyTime;
  date: string;
};

export function getDutyDateTime(d: Date): DutyDateTime {
  const h = d.getHours();
  let time = "" as DutyTime;

  if (h > 10 && h < 19) {
    time = "morning";
  } else {
    // If it is night off morning duty
    if (h <= 10) {
      d.setDate(d.getDate() - 1);
    }
    time = "evening";
  }

  return { date: format(d, "dd-MM-yyyy"), time };
}
