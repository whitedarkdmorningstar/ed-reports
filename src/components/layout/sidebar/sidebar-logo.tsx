import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { APP, APP_META } from "@/constants/app.config";
import Image from "next/image";
import Link from "next/link";

export default function SidebarLogo() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          className="h-12"
          render={<Link href={APP.HOME.path} />}
        >
          <Image
            src={"/logo.png"}
            alt="Logo"
            width={36}
            height={36}
            className="dark:hidden"
          />
          <Image
            src={"/logo-dark.png"}
            alt="Logo Dark"
            width={36}
            height={36}
            className="hidden dark:block"
          />
          <div className="truncate text-lg font-bold whitespace-nowrap group-data-[collapsible=icon]:hidden">
            {APP_META.name}
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
