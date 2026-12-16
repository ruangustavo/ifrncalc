import type { Discipline } from "@/actions/get-grades"

import { MINIMUM_RATE, periodAttendance } from "./attendance.ts"
import { disciplineOutlook } from "./final-exam.ts"

const FLOAT_NOISE = 1e-9

function disciplineApproved(discipline: Discipline): boolean {
  const outlook = disciplineOutlook({ ...discipline, finalExamGrade: null })

  if (outlook?.kind === "approved") return true

  return (
    outlook?.kind === "exam" &&
    discipline.finalExamGrade !== null &&
    discipline.finalExamGrade >= outlook.needed - FLOAT_NOISE
  )
}

export function periodApproved(disciplines: Discipline[]): boolean {
  if (disciplines.length === 0) return false

  const attendance = periodAttendance(disciplines)

  if (attendance !== null && attendance.rate < MINIMUM_RATE) return false

  return disciplines.every(disciplineApproved)
}
