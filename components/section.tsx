import type React from "react"
import { forwardRef } from "react"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string
  children: React.ReactNode
}

const Section = forwardRef<HTMLElement, SectionProps>(({ id, children, className, ...props }, ref) => {
  return (
    <section
      id={id}
      ref={ref}
      className={cn("min-h-screen w-full py-16 md:py-24 scroll-mt-16 md:scroll-mt-20", className)}
      {...props}
    >
      <div className="container mx-auto px-4">{children}</div>
    </section>
  )
})

Section.displayName = "Section"

export default Section
