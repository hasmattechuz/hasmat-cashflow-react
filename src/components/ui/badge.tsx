import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva({
  variants: {
    default: {
      cva: "px-2.5 py-0.5 rounded-full text-xs font-medium",
      variants: {
        variant: {
          default: "bg-gray-100 text-gray-800",
          secondary: "bg-gray-200 text-gray-700",
          destructive: "bg-red-100 text-red-800",
          outline: "text-gray-800 border border-gray-300",
        },
      },
    },
  },
})

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  variant?: VariantProps<typeof badgeVariants>
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Badge.displayName = "Badge"

export { Badge, badgeVariants }
