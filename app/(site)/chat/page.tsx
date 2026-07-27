import type { Metadata } from "next";
import { Suspense } from "react";
import ChatPageClient from "@/components/ChatPageClient";

export const metadata: Metadata = {
  title: "Suhbat — Arizachi",
  description: "Arizachi bilan suhbatlashib huquqiy hujjat matnini tayyorlang.",
};

export default function ChatPage() {
  return (
    <Suspense fallback={null}>
      <ChatPageClient />
    </Suspense>
  );
}
