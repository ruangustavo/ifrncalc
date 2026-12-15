import assert from "node:assert/strict"
import { test } from "node:test"

import { describePeriodAttendance } from "./describe-period-attendance.ts"

test("says how many more days the student can miss", () => {
  assert.deepEqual(
    describePeriodAttendance({ absences: 37, rate: 91, limit: 180 }),
    {
      tone: "calm",
      rate: 91,
      message: "Dá pra faltar uns 23 dias, contando 6 aulas por dia.",
    },
  )
})

test("counts a single day left in the singular", () => {
  assert.equal(
    describePeriodAttendance({ absences: 174, rate: 78, limit: 180 }).message,
    "Dá pra faltar cerca de 1 dia, contando 6 aulas por dia.",
  )
})

test("counts classes when less than a day is left", () => {
  assert.equal(
    describePeriodAttendance({ absences: 177, rate: 76, limit: 180 }).message,
    "Dá pra faltar mais 3 aulas, menos de um dia.",
  )
  assert.equal(
    describePeriodAttendance({ absences: 179, rate: 75, limit: 180 }).message,
    "Dá pra faltar mais 1 aula, menos de um dia.",
  )
})

test("warns when the student reached the limit", () => {
  assert.deepEqual(
    describePeriodAttendance({ absences: 180, rate: 75, limit: 180 }),
    {
      tone: "alert",
      rate: 75,
      message:
        "Você chegou no limite de faltas. Mais uma e você reprova por falta.",
    },
  )
})

test("says how far past the limit the student is", () => {
  assert.deepEqual(
    describePeriodAttendance({ absences: 212, rate: 70, limit: 180 }),
    {
      tone: "alert",
      rate: 70,
      message:
        "Passou 32 faltas do limite. Se alguma falta teve atestado, procure a Diretoria Acadêmica.",
    },
  )
})
