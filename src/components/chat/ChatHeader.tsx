"use client"

import { signOut } from "next-auth/react"
import { Button } from "../../components/ui/button"

export function ChatHeader() {
  return (
    <header className="flex items-center justify-between border-b p-4">
      <h1 className="text-sm font-medium">
        AI Tool Assistant
      </h1>

      <Button
        variant="outline"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Logout
      </Button>
    </header>
  )
}
