import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/auth"

export default async function ChatPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return null
  }

  return (
    <main className="p-6">
      <h1 className="text-lg font-semibold">
        AI Chat
      </h1>
    </main>
  )
}
