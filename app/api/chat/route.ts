import OpenAI from "openai";
import { NextRequest } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "OPENAI_API_KEY sozlanmagan. .env.local faylida kalitni kiriting." },
      { status: 500 }
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Noto'g'ri so'rov formati." }, { status: 400 });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Xabarlar ro'yxati bo'sh." }, { status: 400 });
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  let stream;
  try {
    stream = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      stream: true,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Noma'lum xatolik";
    return Response.json({ error: `OpenAI so'rovida xatolik: ${message}` }, { status: 502 });
  }

  const encoder = new TextEncoder();
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const delta = chunk.choices[0]?.delta?.content ?? "";
          if (delta) controller.enqueue(encoder.encode(delta));
        }
      } catch {
        controller.enqueue(
          encoder.encode("\n\n[Ulanishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.]")
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
