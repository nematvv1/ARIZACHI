"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ChatPanel from "@/components/ChatPanel";
import { DOCUMENT_TYPES } from "@/lib/systemPrompt";

export default function ChatPageClient() {
  const searchParams = useSearchParams();
  const [starterMessage, setStarterMessage] = useState<string | null>(null);

  useEffect(() => {
    const type = searchParams.get("type");
    const doc = DOCUMENT_TYPES.find((d) => d.id === type);
    if (doc) setStarterMessage(doc.starterMessage);
  }, [searchParams]);

  return (
    <section className="relative mx-auto max-w-3xl px-6 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Suhbat</h1>
        <p className="mt-2 text-sm text-white/55">
          Vaziyatingizni yozing — Arizachi sizga savollar berib, hujjat matnini
          tayyorlaydi.
        </p>
      </div>
      <ChatPanel
        starterMessage={starterMessage}
        onStarterConsumed={() => setStarterMessage(null)}
      />
    </section>
  );
}
