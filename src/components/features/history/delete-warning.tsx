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

export default function DeleteWarning({ onDelete }: { onDelete: () => void }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant={"destructive"}>Delete</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Report?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. Do you want to continue?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-row justify-end">
          <DialogClose render={<Button variant={"outline"}>Cancel</Button>} />
          <DialogClose
            render={
              <Button variant={"destructive"} onClick={onDelete}>
                Delete
              </Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
