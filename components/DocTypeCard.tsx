"use client";

import Link from "next/link";
import TiltCard from "./TiltCard";
import type { DocumentType } from "@/lib/systemPrompt";

export default function DocTypeCard({ doc }: { doc: DocumentType }) {
  return (
    <Link href={`/documents/${doc.id}`} className="block">
      <TiltCard className="h-full cursor-pointer p-5">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-xl">
          {doc.icon}
        </div>
        <h3 className="mb-1 text-sm font-semibold text-white">{doc.title}</h3>
        <p className="mb-3 text-xs leading-relaxed text-white/55">{doc.description}</p>
        <span className="text-xs font-medium text-fuchsia-300">Batafsil →</span>
      </TiltCard>
    </Link>
  );
}
