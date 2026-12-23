"use client";

import { CalculatorIcon, CalendarClockIcon } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { APP } from "@/constants/app.config";
import { Suspense } from "react";
import SidebarLogo from "./sidebar-logo";
import { SidebarMain, SidebarMainItem } from "./sidebar-main";
// import { SidebarUser } from "./sidebar-user";

// This is sample data.
const navMain: SidebarMainItem[] = [
  {
    ...APP.HOME,
    icon: CalculatorIcon,
  },
  {
    ...APP.HISTORY,
    icon: CalendarClockIcon,
  },
  // "Separator",
];

export function AppSidebar() {
  return (
    <Sidebar collapsible={"icon"}>
      <SidebarHeader>
        <SidebarLogo />
      </SidebarHeader>
      <SidebarContent>
        <Separator />
        <Suspense fallback={<div />}>
          <SidebarMain items={navMain} />
        </Suspense>
      </SidebarContent>
      {/* <SidebarFooter>
        <SidebarUser />
      </SidebarFooter> */}
      <SidebarRail />
    </Sidebar>
  );
}
