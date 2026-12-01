import { getServerSession } from "next-auth"

import { authOptions } from "@/lib/auth"

import { Calculator } from "./_components/calculator"

export default async function Calculadora() {
  const session = await getServerSession(authOptions)

  return <Calculator user={session?.user ?? null} />
}
