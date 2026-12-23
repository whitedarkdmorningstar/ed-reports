"use client";

import {
  PanelLeftCloseIcon,
  PanelRightCloseIcon,
  type LucideIcon,
} from "lucide-react";

import { Separator } from "@/components/ui/separator";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggler } from "./theme-toggler";

export type SidebarMainItem =
  | {
      title: string;
      path: string;
      icon?: LucideIcon;
      isActive?: boolean;
    }
  | "Separator";

export function SidebarMain({ items }: { items: SidebarMainItem[] }) {
  const pathname = usePathname();
  const { state, toggleSidebar, setOpen, setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    setOpen(false); // Collapses/hides the desktop sidebar
    setOpenMobile(false); // Closes the mobile sheet drawer
  };

  return (
    <SidebarGroup>
      <SidebarMenu className="gap-1">
        {items.map((item, i) =>
          item === "Separator" ? (
            <Separator key={i.toString()} />
          ) : (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                className={cn(
                  pathname === item.path &&
                    "animate-pulse [animation-duration:2s]",
                )}
                onClick={handleLinkClick}
                render={<Link href={item.path} />}
                isActive={pathname === item.path}
              >
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ),
        )}

        <Separator />

        <ThemeToggler />

        <Separator />

        <SidebarMenuItem>
          <SidebarMenuButton tooltip={"Toggle Sidebar"} onClick={toggleSidebar}>
            {state === "collapsed" ? (
              <PanelRightCloseIcon />
            ) : (
              <PanelLeftCloseIcon />
            )}
            <span>Hide Sidebar</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
