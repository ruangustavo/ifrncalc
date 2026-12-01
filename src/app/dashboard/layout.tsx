import type { Metadata } from "next"
import { getServerSession } from "next-auth"
import type React from "react"

import { authOptions } from "@/lib/auth"

import { Header } from "./_components/header"

export const metadata: Metadata = { title: "Boletim" }

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  return (
    <>
      <Header
        viewer={
          session ? { kind: "member", user: session.user } : { kind: "guest" }
        }
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </>
  )
}
