"use client";

// Home Page Navbar
import NavbarLogo from "./mobile-navbar-logo";

export default function HomeNavbar() {
  return (
    <nav className="border-border flex h-12 items-center border-b px-4 backdrop-blur-md lg:h-15">
      <div className="flex flex-1 items-center gap-2">
        <div className="flex-1">
          <NavbarLogo />
        </div>
        <div className="flex items-center gap-2">{/**Button Right */}</div>
      </div>
    </nav>
  );
}
