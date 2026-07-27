import type { Metadata } from "next";
import DocTypeCard from "@/components/DocTypeCard";
import { DOCUMENT_TYPES } from "@/lib/systemPrompt";

export const metadata: Metadata = {
  title: "Hujjat turlari — Arizachi",
  description: "Arizachi tayyorlab bera oladigan hujjat turlari ro'yxati.",
};

export default function DocumentsPage() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Hujjat turlari</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/55">
          Kerakli hujjat turini tanlang — batafsil ma&apos;lumot va suhbatni boshlash tugmasini
          ko&apos;rasiz.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DOCUMENT_TYPES.map((doc) => (
          <DocTypeCard key={doc.id} doc={doc} />
        ))}
      </div>
    </section>
  );
}
