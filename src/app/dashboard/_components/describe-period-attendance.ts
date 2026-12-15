import {
  describeAbsences,
  type PeriodAttendance,
} from "../../../utils/attendance.ts"

export interface PeriodAttendanceView {
  tone: "calm" | "alert"
  rate: number
  message: string
}

const CLASSES_PER_DAY = 6

function describeClasses(count: number): string {
  return count === 1 ? "1 aula" : `${count} aulas`
}

export function describePeriodAttendance({
  absences,
  rate,
  limit,
}: PeriodAttendance): PeriodAttendanceView {
  const remaining = limit - absences
  const days = Math.floor(remaining / CLASSES_PER_DAY)

  if (days > 0)
    return {
      tone: "calm",
      rate,
      message: `Dá pra faltar ${days === 1 ? "cerca de 1 dia" : `uns ${days} dias`}, contando ${CLASSES_PER_DAY} aulas por dia.`,
    }

  if (remaining > 0)
    return {
      tone: "calm",
      rate,
      message: `Dá pra faltar mais ${describeClasses(remaining)}, menos de um dia.`,
    }

  if (remaining === 0)
    return {
      tone: "alert",
      rate,
      message:
        "Você chegou no limite de faltas. Mais uma e você reprova por falta.",
    }

  return {
    tone: "alert",
    rate,
    message: `Passou ${describeAbsences(-remaining)} do limite. Se alguma falta teve atestado, procure a Diretoria Acadêmica.`,
  }
}
