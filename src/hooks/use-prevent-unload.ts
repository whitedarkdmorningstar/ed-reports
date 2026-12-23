"use client";

import { useEffect } from "react";

// When condition is true,
// Prevent reloading current page or switching to new page
export function usePreventUnload(condition: boolean) {
  useEffect(() => {
    if (!condition) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [condition]);
}
