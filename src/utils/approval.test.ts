import assert from "node:assert/strict"
import { test } from "node:test"

import { periodApproved } from "./approval.ts"
import type { Attendance } from "./attendance.ts"

const stage = (grade: number | null, exists = true) => ({
  grade,
  isAvailable: exists && grade === null,
  passingGrade: exists ? 0 : -1,
})

const discipline = (
  grades: (number | null)[],
  {
    finalExamGrade = null,
    attendance = null,
  }: { finalExamGrade?: number | null; attendance?: Attendance | null } = {},
) => ({
  id: "TEC.1440",
  name: "Matemática III",
  hours: 120,
  partialAverage: null,
  attendance,
  finalExamGrade,
  E1: stage(grades[0] ?? null, grades.length > 0),
  E2: stage(grades[1] ?? null, grades.length > 1),
  E3: stage(grades[2] ?? null, grades.length > 2),
  E4: stage(grades[3] ?? null, grades.length > 3),
})

test("every discipline closed at 60 or more approves the period", () => {
  assert.equal(
    periodApproved([discipline([60, 60, 60, 60]), discipline([70, 82])]),
    true,
  )
})

test("a discipline with a bimester still open keeps the period open", () => {
  assert.equal(
    periodApproved([discipline([90, 90, 90, 90]), discipline([90, 90, null])]),
    false,
  )
})

test("a discipline closed below 60 without a final exam fails the period", () => {
  assert.equal(
    periodApproved([
      discipline([90, 90, 90, 90]),
      discipline([50, 50, 50, 50]),
    ]),
    false,
  )
})

test("a final exam that reaches the needed grade approves the discipline", () => {
  assert.equal(
    periodApproved([discipline([50, 50, 50, 50], { finalExamGrade: 70 })]),
    true,
  )
})

test("a final exam below the needed grade fails the discipline", () => {
  assert.equal(
    periodApproved([discipline([50, 50, 50, 50], { finalExamGrade: 60 })]),
    false,
  )
})

test("attendance below 75% fails the period even with every grade passing", () => {
  assert.equal(
    periodApproved([
      discipline([90, 90, 90, 90], {
        attendance: { absences: 40, rate: 66, classesHeld: 120 },
      }),
    ]),
    false,
  )
})

test("a period with no disciplines is not approved", () => {
  assert.equal(periodApproved([]), false)
})
