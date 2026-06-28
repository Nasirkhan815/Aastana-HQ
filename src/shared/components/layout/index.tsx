import * as React from "react"
import { cn } from "@/shared/lib/utils"

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

type PageProps = React.HTMLAttributes<HTMLElement>

export function Page({ className, ...props }: PageProps) {
  return (
    <main
      className={cn("flex min-h-screen flex-col bg-canvas", className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Container                                                                  */
/* -------------------------------------------------------------------------- */

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

export function Container({ size = "lg", className, ...props }: ContainerProps) {
  const sizeClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-screen-2xl",
    full: "max-w-full",
  }

  return (
    <div
      className={cn("mx-auto w-full px-4 md:px-6 lg:px-8", sizeClasses[size], className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Section                                                                    */
/* -------------------------------------------------------------------------- */

export function Section({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <section className={cn("py-8 md:py-12 lg:py-16", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Stack (Vertical Flow)                                                      */
/* -------------------------------------------------------------------------- */

interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: "sm" | "md" | "lg" | "xl"
}

export function Stack({ spacing = "md", className, ...props }: StackProps) {
  const spacingClasses = {
    sm: "space-y-2",
    md: "space-y-4",
    lg: "space-y-8",
    xl: "space-y-12",
  }
  return <div className={cn("flex flex-col", spacingClasses[spacing], className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Inline (Horizontal Flow)                                                   */
/* -------------------------------------------------------------------------- */

interface InlineProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: "sm" | "md" | "lg" | "xl"
  align?: "start" | "center" | "end" | "between"
}

export function Inline({ spacing = "md", align = "start", className, ...props }: InlineProps) {
  const spacingClasses = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-8",
    xl: "gap-12",
  }
  const alignClasses = {
    start: "justify-start items-start",
    center: "justify-center items-center",
    end: "justify-end items-end",
    between: "justify-between items-center",
  }
  return <div className={cn("flex flex-row flex-wrap", spacingClasses[spacing], alignClasses[align], className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Grid                                                                       */
/* -------------------------------------------------------------------------- */

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 12
  gap?: "sm" | "md" | "lg"
}

export function Grid({ cols = 1, gap = "md", className, ...props }: GridProps) {
  const colClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    12: "grid-cols-12",
  }
  const gapClasses = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  }
  return <div className={cn("grid", colClasses[cols], gapClasses[gap], className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Center                                                                     */
/* -------------------------------------------------------------------------- */

export function Center({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-center", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Spacer                                                                     */
/* -------------------------------------------------------------------------- */

interface SpacerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl"
}

export function Spacer({ size = "md" }: SpacerProps) {
  const sizeClasses = {
    xs: "h-4 w-4",
    sm: "h-8 w-8",
    md: "h-16 w-16",
    lg: "h-32 w-32",
    xl: "h-64 w-64",
  }
  return <div className={cn("shrink-0", sizeClasses[size])} aria-hidden="true" />
}
