import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { ArrowUpRightIcon } from "lucide-react";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";

export interface ErrorScreenProps {
  title?: string;
  description?: string;
  redirect?: string;
  url?: Url;
}

export default function ErrorScreen({
  title,
  description,
  redirect,
  url,
}: ErrorScreenProps) {
  return (
    <div className={"absolute inset-0 flex items-center justify-center gap-3"}>
      <Empty>
        <EmptyHeader>
          <EmptyTitle className={"text-xl"}>{title || "Error!"}</EmptyTitle>
          <EmptyDescription>
            {description || "Page not found."}
          </EmptyDescription>
        </EmptyHeader>
        <Link href={url || "/"}>
          <Button variant={"link"}>
            Go to {redirect || "Home page"} <ArrowUpRightIcon />
          </Button>
        </Link>
      </Empty>
    </div>
  );
}
