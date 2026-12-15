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

  return (
    <section
      aria-label="Seus números"
      className="w-full overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 sm:w-96"
    >
      <div
        className={cn(
          "grid divide-x divide-foreground/10",
          ira !== undefined && view ? "grid-cols-2" : "grid-cols-1",
        )}
      >
        {ira !== undefined && (
          <div className="px-4 pt-2.5 pb-2">
            <h2 className="flex items-center gap-1 text-xs text-muted-foreground">
              IRA
              <IraHelp />
            </h2>
            <p className="text-xl leading-tight font-extrabold tracking-tight tabular-nums">
              {formatIra(ira)}
            </p>
          </div>
        )}
        {view && (
          <div className="px-4 pt-2.5 pb-2">
            <h2 className="text-xs text-muted-foreground">Frequência</h2>
            <p className="text-xl leading-tight font-extrabold tracking-tight tabular-nums">
              {view.rate}%
            </p>
          </div>
        )}
      </div>
      {view && (
        <p
          className={cn(
            "border-t border-foreground/10 px-4 py-2 text-xs text-pretty",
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
