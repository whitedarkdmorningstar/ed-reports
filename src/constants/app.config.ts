import type { Metadata } from "next";

export type AppRouteKey = "HOME" | "HISTORY" | "UPDATE" | "RESULT";

export type AppRouteConfig = {
  path: `/${string}` | "/";
  title: string;
  metadata: Metadata;
};

const prefix = "ED Report";

const defineRoute = (
  path: AppRouteConfig["path"],
  title: string,
  description?: string,
): AppRouteConfig => ({
  path,
  title,
  metadata: {
    title: `${prefix} - ${title}`,
    ...(description ? { description } : {}),
  },
});

export const APP_META = {
  name: "E.D. Reports",
  shortName: "E.D. Reports",
} as const;

export const APP = {
  HOME: defineRoute("/", "Calculator"),
  HISTORY: defineRoute("/history", "History"),
  UPDATE: defineRoute("/update", "Update"),
  RESULT: defineRoute("/result", "Result"),
} as const satisfies Record<AppRouteKey, AppRouteConfig>;
