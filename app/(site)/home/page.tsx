import Link from "next/link";
import DocTypeCard from "@/components/DocTypeCard";
import FadeIn from "@/components/FadeIn";
import DocumentIllustration from "@/components/illustrations/DocumentIllustration";
import { DOCUMENT_TYPES } from "@/lib/systemPrompt";

const FEATURES = [
  {
    icon: "🧠",
    title: "Chuqur tahlil",
    text: "Hujjat yozishdan oldin vaziyatingizni to'liq tushunish uchun aniqlashtiruvchi savollar beradi.",
  },
  {
    icon: "📐",
    title: "Rasmiy tuzilma",
    text: "Har bir hujjat qonuniy talablarga mos, tayyor va rasmiy formatda taqdim etiladi.",
  },
  {
    icon: "🌐",
    title: "3 tilda qo'llab-quvvatlash",
    text: "O'zbek lotin, o'zbek kirill va rus tillarida ishlaydi — tanlagan tilingizda javob oladi.",
  },
];

const STATS = [
  { value: "5", label: "hujjat turi" },
  { value: "3", label: "til" },
  { value: "24/7", label: "mavjud" },
  { value: "~2 daq", label: "o'rtacha vaqt" },
];

const STEPS = [
  {
    number: "01",
    title: "Hujjat turini tanlang",
    text: "Ishdan bo'shash, sudga ariza, shikoyat yoki boshqa turdagi hujjatni tanlang.",
  },
  {
    number: "02",
    title: "Savollarga javob bering",
    text: "AI yordamchi vaziyatingizni tushunish uchun aniq savollar beradi.",
  },
  {
    number: "03",
    title: "Tayyor hujjatni oling",
    text: "Rasmiy formatda tuzilgan matnni nusxalab, o'z ehtiyojingiz uchun ishlating.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 pt-20 pb-14 text-center lg:flex-row lg:text-left">
        <div className="flex-1">
          <FadeIn>
            <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70">
              Sun&apos;iy intellekt asosidagi huquqiy yordamchi
            </span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-br from-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
                Arizachi
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mt-5 max-w-2xl text-balance text-base text-white/60 sm:text-lg">
              Ariza, shikoyat, talabnoma va rasmiy murojaatlaringizni bir necha daqiqada,
              to&apos;g&apos;ri va rasmiy uslubda tayyorlab beradigan aqlli yordamchi.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold shadow-[0_10px_40px_rgba(129,74,255,0.45)] transition-transform hover:scale-105"
              >
                Suhbatni boshlash →
              </Link>
              <Link
                href="/documents"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                Hujjat turlarini ko&apos;rish
              </Link>
            </div>
          </FadeIn>
        </div>
        <div className="flex-shrink-0">
          <DocumentIllustration className="h-48 w-48 animate-float sm:h-56 sm:w-56" />
        </div>
      </section>

      <section className="relative mx-auto max-w-4xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="bg-gradient-to-br from-indigo-300 to-fuchsia-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-white/50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
            >
              <div className="mb-2 text-2xl">{f.icon}</div>
              <h3 className="mb-1 text-sm font-semibold">{f.title}</h3>
              <p className="text-xs leading-relaxed text-white/55">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-2 text-center text-2xl font-bold text-white">Qanday ishlaydi</h2>
        <p className="mb-10 text-center text-sm text-white/50">Uch oddiy qadam — bir necha daqiqada</p>
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:block" />
          {STEPS.map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="relative z-10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#07060c] text-sm font-bold text-fuchsia-300">
                {step.number}
              </div>
              <h3 className="mb-1 text-sm font-semibold text-white">{step.title}</h3>
              <p className="mx-auto max-w-xs text-xs leading-relaxed text-white/55">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 py-10">
        <h2 className="mb-1 text-center text-lg font-semibold text-white/90">
          Qaysi hujjat kerak?
        </h2>
        <p className="mb-6 text-center text-sm text-white/50">
          Turini tanlab batafsil ma&apos;lumot bilan tanishing
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOCUMENT_TYPES.map((doc) => (
            <DocTypeCard key={doc.id} doc={doc} />
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/15 to-fuchsia-500/15 p-10 text-center backdrop-blur-xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Hoziroq boshlang</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
            Vaziyatingizni yozing — qolganini Arizachi o&apos;z zimmasiga oladi.
          </p>
          <Link
            href="/chat"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(129,74,255,0.45)] transition-transform hover:scale-105"
          >
            Suhbatni boshlash →
          </Link>
        </div>
      </section>
    </div>
  );
}
