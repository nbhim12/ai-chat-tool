import { getServerSession } from "next-auth"
import { authOptions } from "../lib/auth"
import { redirect } from "next/navigation"

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  if (session) {
    redirect("/chat")
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-xl font-semibold">AI Tool Assistant</h1>
    </main>
  )
}
