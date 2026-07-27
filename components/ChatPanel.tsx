"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LANGUAGE_OPTIONS, type LanguageOption } from "@/lib/systemPrompt";
import clsx from "clsx";

type ChatMessage = { role: "user" | "assistant"; content: string };

const GREETING =
  "Assalomu alaykum! Men Arizachi — huquqiy hujjat tuzishda yordam beruvchi maslahatchiman. Vaziyatingizni o'z so'zlaringiz bilan yozing — sizga to'g'ri savollar berib, so'ng rasmiy hujjat matnini tayyorlab beraman.";

export default function ChatPanel({
  starterMessage,
  onStarterConsumed,
}: {
  starterMessage: string | null;
  onStarterConsumed: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<LanguageOption>(LANGUAGE_OPTIONS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (starterMessage) {
      void sendMessage(starterMessage);
      onStarterConsumed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starterMessage]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const nextHistory: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    const payloadMessages: ChatMessage[] = [
      { role: "user", content: `[Til sozlamasi: ${language.instruction}]` },
      ...nextHistory,
    ];

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Server bilan bog'lanishda xatolik yuz berdi.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Noma'lum xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  }

  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div
      id="chat"
      className="relative flex h-[75vh] max-h-[820px] min-h-[520px] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-lg shadow-lg">
            ⚖️
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Arizachi</p>
            <p className="text-xs text-white/50">Huquqiy hujjat tuzish yordamchisi</p>
          </div>
        </div>
        <div className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1">
          {LANGUAGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setLanguage(opt)}
              className={clsx(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                language.id === opt.id
                  ? "bg-white text-black"
                  : "text-white/60 hover:text-white"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={clsx("flex", m.role === "user" ? "justify-end" : "justify-start")}
            >
              <div
                className={clsx(
                  "group relative max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md",
                  m.role === "user"
                    ? "bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white"
                    : "border border-white/10 bg-white/[0.06] text-white/90"
                )}
              >
                {m.content || (loading && i === messages.length - 1 ? "…" : "")}
                {m.role === "assistant" && m.content && (
                  <button
                    onClick={() => copyToClipboard(m.content)}
                    className="absolute -bottom-3 right-2 rounded-full border border-white/10 bg-black/60 px-2 py-0.5 text-[10px] text-white/60 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
                  >
                    Nusxalash
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {error && (
          <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-white/10 p-4">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Vaziyatingizni yozing yoki savolga javob bering..."
          className="max-h-32 flex-1 resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/30"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-opacity disabled:opacity-40"
        >
          Yuborish
        </button>
      </form>
    </div>
  );
}
