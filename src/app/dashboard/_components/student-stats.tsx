import { formatIra } from "@/lib/ira"
import { cn } from "@/lib/utils"
import type { PeriodAttendance } from "@/utils/attendance"

import { describePeriodAttendance } from "./describe-period-attendance"
import { IraHelp } from "./ira-help"

interface StudentStatsProps {
  ira?: number
  attendance: PeriodAttendance | null
}

export function StudentStats({ ira, attendance }: StudentStatsProps) {
  if (ira === undefined && !attendance) return null

  const view = attendance && describePeriodAttendance(attendance)
  const both = ira !== undefined && view !== null

  return (
    <section
      aria-label="Seus números"
      className={cn(
        "w-full overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10",
        !both && "md:w-fit md:min-w-40",
      )}
    >
      <div
        className={cn(
          "grid divide-x divide-foreground/10",
          both ? "grid-cols-2 md:grid-cols-[10rem_1fr]" : "grid-cols-1",
        )}
      >
        {ira !== undefined && (
          <div className="px-4 pt-2.5 pb-2 md:px-6 md:py-2.5">
            <h2 className="flex items-center gap-1 text-xs text-muted-foreground md:text-sm">
              IRA
              <IraHelp />
            </h2>
            <p className="text-xl leading-tight font-extrabold tracking-tight tabular-nums">
              {formatIra(ira)}
            </p>
          </div>
        )}
        {view && (
          <div
            className={cn(
              "px-4 pt-2.5 pb-2 md:px-6 md:py-2.5",
              view.tone === "alert" && "md:bg-grade-hard",
            )}
          >
            <h2 className="text-xs text-muted-foreground md:text-sm">
              Frequência
            </h2>
            <p className="text-xl leading-tight font-extrabold tracking-tight tabular-nums">
              {view.rate}%
            </p>
            <p
              className={cn(
                "hidden text-xs md:block",
                view.tone === "alert"
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {view.message}
            </p>
          </div>
        )}
      </div>
      {view && (
        <p
          className={cn(
            "border-t border-foreground/10 px-4 py-2 text-xs text-pretty md:hidden",
            view.tone === "alert"
              ? "bg-grade-hard font-semibold text-foreground"
              : "text-muted-foreground",
          )}
        >
          {view.message}
        </p>
      )}
    </section>
  )
}
