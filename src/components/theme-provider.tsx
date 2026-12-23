"use client";

import { AppProgressProvider } from "@bprogress/next";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import * as React from "react";

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      <AppProgressProvider
        height="4px"
        color="rgb(56, 68, 199)"
        options={{ showSpinner: false }}
        shallowRouting
      >
        {children}
      </AppProgressProvider>
    </NextThemesProvider>
  );
}

export { ThemeProvider };
