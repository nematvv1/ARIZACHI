import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCUMENT_TYPES } from "@/lib/systemPrompt";

export function generateStaticParams() {
  return DOCUMENT_TYPES.map((doc) => ({ id: doc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const doc = DOCUMENT_TYPES.find((d) => d.id === id);
  return {
    title: doc ? `${doc.title} — Arizachi` : "Hujjat topilmadi",
    description: doc?.description,
  };
}

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = DOCUMENT_TYPES.find((d) => d.id === id);
  if (!doc) notFound();

  return (
    <section className="relative mx-auto max-w-3xl px-6 py-16">
      <Link href="/documents" className="mb-6 inline-block text-sm text-white/50 hover:text-white">
        ← Barcha hujjatlar
      </Link>

      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
          {doc.icon}
        </div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{doc.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{doc.longDescription}</p>

        <div className="mt-8">
          <h2 className="mb-3 text-sm font-semibold text-white/80">
            Suhbat davomida so&apos;raladigan ma&apos;lumotlar
          </h2>
          <ul className="space-y-2">
            {doc.requiredInfo.map((info) => (
              <li key={info} className="flex items-start gap-2 text-sm text-white/60">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-fuchsia-400" />
                {info}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/chat?type=${doc.id}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(129,74,255,0.45)] transition-transform hover:scale-105"
        >
          Suhbatni boshlash →
        </Link>
      </div>
    </section>
  );
}
