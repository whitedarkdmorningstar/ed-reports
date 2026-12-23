import { cn } from "cn";
import React from "react";

export function H1({
  className,
  children,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      {...props}
      className={cn("text-3xl font-bold tracking-wide md:text-4xl", className)}
    >
      {children}
    </h1>
  );
}

export function H2({
  className,
  children,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={cn("text-2xl font-bold tracking-wide md:text-3xl", className)}
    >
      {children}
    </h2>
  );
}

export function H3({
  className,
  children,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      {...props}
      className={cn("text-xl font-bold tracking-wide md:text-2xl", className)}
    >
      {children}
    </h3>
  );
}

export function H4({
  className,
  children,
  ...props
}: React.ComponentProps<"h4">) {
  return (
    <h4
      {...props}
      className={cn("text-lg font-bold tracking-wide md:text-xl", className)}
    >
      {children}
    </h4>
  );
}
