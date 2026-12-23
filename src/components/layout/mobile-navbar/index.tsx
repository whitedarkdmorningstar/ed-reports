// Navbar displays on phone only

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Suspense } from "react";
import MobileNavbarLogo, { Logo } from "./mobile-navbar-logo";

export default function MobileNavbar() {
  return (
    <nav className="border-border flex h-14 items-center border-b px-4 backdrop-blur-md md:hidden">
      <div className="flex flex-1 items-center gap-2">
        <div className="flex-1">
          <Suspense fallback={<Logo />}>
            <MobileNavbarLogo />
          </Suspense>
        </div>
        <div className="flex items-center gap-2">
          <SidebarTrigger />
        </div>
      </div>
    </nav>
  );
}
