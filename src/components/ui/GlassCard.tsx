import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  interactive?: boolean
}

export function GlassCard({ children, className, interactive = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl transition-all duration-300",
        interactive && "hover:shadow-[0_8px_32px_0_rgba(56,189,248,0.2)] hover:-translate-y-1 cursor-pointer",
        className
      )}
      {...props}
    >
      <div className="relative z-10 w-full h-full p-6">{children}</div>
    </div>
  )
}
