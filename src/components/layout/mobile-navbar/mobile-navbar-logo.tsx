"use client";

import { Button } from "@/components/ui/button";
import { H4 } from "@/components/ui/heading";
import { APP, APP_META } from "@/constants/app.config";
import { useDuty } from "@/hooks/use-duty";
import { useRouter } from "@bprogress/next";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function MobileNavbarLogo() {
  const pathname = usePathname();
  const router = useRouter();
  const duty = useDuty();

  return (
    <div className="flex items-center gap-2">
      {pathname !== APP.HOME.path && (
        <Button variant={"ghost"} size={"icon"} onClick={() => router.back()}>
          <ArrowLeftIcon className="size-6" />
        </Button>
      )}
      <Logo>{duty}</Logo>
    </div>
  );
}

export function Logo({ children }: { children?: ReactNode }) {
  return (
    <Link href={APP.HOME.path} className="flex items-center gap-4">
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
      <div>
        <H4 className="whitespace-nowrap md:hidden">{APP_META.shortName}</H4>
        {children}
      </div>
    </Link>
  );
}
