"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { APP } from "@/constants/app.config";
import { ReportRecord } from "@/lib/firebase/utils";
import Link from "next/link";
import ResultDisplay from "../result/result-display";
import DeleteWarning from "./delete-warning";

export default function Result({
  data,
  handleDelete,
}: {
  data: ReportRecord[] | null;
  handleDelete: (id: string) => void;
}) {
  if (data === null || data.length === 0) return null;

  return (
    <CardContent>
      <Accordion>
        {data.map((item) => (
          <AccordionItem key={item.id}>
            <AccordionTrigger>
              {item.date} ({item.time})
            </AccordionTrigger>
            <AccordionContent className={"p-2"}>
              {/**Update etc. */}
              <div className="mb-4 flex items-center justify-end gap-4">
                <DeleteWarning onDelete={() => handleDelete(item.id)} />
                <Button
                  nativeButton={false}
                  render={
                    <Link
                      href={`${APP.UPDATE.path}/${item.id}`}
                      className={"no-underline! hover:no-underline!"}
                    />
                  }
                >
                  Update
                </Button>
              </div>
              <ResultDisplay counter={item} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </CardContent>
  );
}
