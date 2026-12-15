"use client"

import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function IraHelp() {
  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={0}
        render={
          <button
            type="button"
            aria-label="O que é o IRA?"
            className="-m-2 p-2 text-muted-foreground/70 transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none data-popup-open:text-foreground"
          />
        }
      >
        <HugeiconsIcon
          strokeWidth={2}
          icon={HelpCircleIcon}
          className="size-3.5"
        />
      </PopoverTrigger>
      <PopoverContent className="max-w-56">
        Índice de Rendimento Acadêmico: a média geral do seu curso, de 0 a 100.
      </PopoverContent>
    </Popover>
  )
}
