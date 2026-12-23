"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ResetWarning({ reset }: { reset: () => void }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant={"destructive"}>Reset</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reset Report?</DialogTitle>
          <DialogDescription>
            Reset will clear all of your current report data, including redo
            data. (Not include 'saved draft')
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-row justify-end">
          <DialogClose render={<Button variant={"outline"}>Cancel</Button>} />
          <DialogClose
            render={
              <Button variant={"destructive"} onClick={reset}>
                Reset
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
