// To use with Sidebar

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "cn";
import { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function Main({ children, className }: Props) {
  return (
    <main
      className={cn(
        "flex flex-col transition-[left] duration-200 ease-linear",
        "fixed inset-y-0 right-0 left-0 min-h-0 lg:left-(--sidebar-width-icon)",
        "lg:group-data-[state=expanded]/sidebar-wrapper:left-(--sidebar-width)",
        className,
      )}
    >
      {children}
    </main>
  );
}

export function MainSection({ children, className }: Props) {
  return (
    <section
      className={cn(
        "scrollbar-sm flex h-full flex-1 flex-col overflow-y-auto p-2 md:p-4",
        className,
      )}
    >
      {children}
      <div className="h-12 shrink-0" aria-hidden="true" />
    </section>
  );
}

export function MainContent({ children, className }: Props) {
  return (
    <Card className={cn("flex h-full min-h-0 flex-1")}>
      <CardContent className={cn("flex h-full min-h-0 flex-1", className)}>
        {children}
      </CardContent>
    </Card>
  );
}

export function View({ children, className }: Props) {
  return (
    <section
      className={cn("scrollbar-sm flex h-full min-h-0 flex-1", className)}
    >
      {children}
    </section>
  );
}
