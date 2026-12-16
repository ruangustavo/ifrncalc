import { getServerSession } from "next-auth"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { after } from "next/server"

import { getGrades } from "@/actions/get-grades"
import { getStudentData } from "@/actions/get-student-data"
import { recordGradeSimulated } from "@/actions/record-event"
import { FeedbackBanner } from "@/components/feedback-banner"
import { FeedbackCard } from "@/components/feedback-card"
import { FEEDBACK_DISMISSED_COOKIE } from "@/components/feedback-cookie"
import { authOptions } from "@/lib/auth"
import { isComputingCourse } from "@/lib/computing-course"
import { db } from "@/lib/db"
import { notifyError } from "@/lib/notify"
import { StudentIdentitySchema, upsertStudent } from "@/lib/students"
import { GradesProvider } from "@/store/grades"
import { periodApproved } from "@/utils/approval"
import { periodAttendance } from "@/utils/attendance"

import { ApprovalCelebration } from "./_components/approval-celebration"
import { GithubSignature } from "./_components/github-signature"
import { MaintenanceNotice } from "./_components/maintenance-notice"
import { ReportHeading } from "./_components/report-heading"
import { StandaloneRefresh } from "./_components/standalone-refresh"
import { StudentStats } from "./_components/student-stats"
import { TableGrades } from "./_components/table-grades"
import { VisitRecorder } from "./_components/visit-recorder"

export default async function Dashboard() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/")
  }

  const [gradesResponse, studentData, cookieStore] = await Promise.all([
    getGrades(),
    getStudentData(),
    cookies(),
  ])

  const feedbackDismissed = cookieStore.has(FEEDBACK_DISMISSED_COOKIE)

  const showGithubSignature =
    studentData.academic !== undefined &&
    isComputingCourse(studentData.academic.course)

  after(async () => {
    const identity = StudentIdentitySchema.safeParse(session)

    if (!db || !identity.success) {
      return
    }

    try {
      await upsertStudent(db, {
        ...identity.data,
        academic: studentData.academic ?? null,
      })
    } catch (error) {
      notifyError("dashboard / analytics", {
        message: error instanceof Error ? error.message : String(error),
      })
    }
  })

  return (
    <>
      <div className="space-y-6 pt-6 pb-28 lg:pt-10">
        <ReportHeading
          period={gradesResponse.success ? gradesResponse.period : undefined}
          course={studentData.academic?.course}
          courseStage={studentData.academic?.currentPeriod}
        />
        {!feedbackDismissed && <FeedbackBanner user={session.user} />}
        <div className="space-y-6 md:space-y-2">
          <StudentStats
            ira={studentData.ira}
            attendance={
              gradesResponse.success
                ? periodAttendance(gradesResponse.grades)
                : null
            }
          />
          <GradesProvider
            scope={{ kind: "student", onGradeSimulated: recordGradeSimulated }}
          >
            <TableGrades gradesResponse={gradesResponse} />
          </GradesProvider>
        </div>
        <FeedbackCard user={session.user} />
        {showGithubSignature && <GithubSignature />}
        <MaintenanceNotice />
        <VisitRecorder />
        <StandaloneRefresh />
      </div>
      {gradesResponse.success && periodApproved(gradesResponse.grades) && (
        <ApprovalCelebration
          period={gradesResponse.period}
          disciplines={gradesResponse.grades.length}
        />
      )}
    </>
  )
}
