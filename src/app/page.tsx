"use client"

import { signIn, signOut, useSession } from "next-auth/react"
import { Button } from "../components/ui/button"
import { redirect } from "next/navigation"


export default function HomePage() {
  const { data: session } = useSession()

  if (session) {
    redirect("/chat")
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-xl font-semibold">
        AI Tool Assistant
      </h1>

      {!session ? (
        <Button onClick={() => signIn()}>
          Sign in
        </Button>
      ) : (
        <>
          <p>Signed in as {session.user?.email}</p>
          <Button onClick={() => signOut()}>
            Sign out
          </Button>
        </>
      )}
    </main>
  )
}
