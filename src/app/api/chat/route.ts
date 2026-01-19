import {
  streamText,
  createUIMessageStreamResponse,
} from "ai"
import { aiModel } from "../../../lib/ai"

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = await streamText({
    model: aiModel,
    messages,
  })

  // ✅ v6 CORRECT RETURN
  return createUIMessageStreamResponse({
    stream: result.toUIMessageStream(),
  })
}
