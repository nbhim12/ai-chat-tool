import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/auth"
import { ChatHeader } from "../../components/chat/ChatHeader"

export default async function ChatPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return null
  }

  return (
    <main className="flex min-h-screen flex-col">
      <ChatHeader />
      <div className="flex-1 p-6">
        {/* Chat UI will go here */}
      </div>
    </main>
  )
}
