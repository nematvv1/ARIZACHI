import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-16 border-t border-white/10 bg-black/20">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-sm shadow-lg">
              ⚖️
            </span>
            Arizachi
          </div>
          <div className="flex gap-6 text-sm text-white/50">
            <Link href="/home" className="hover:text-white">
              Bosh sahifa
            </Link>
            <Link href="/documents" className="hover:text-white">
              Hujjatlar
            </Link>
            <Link href="/chat" className="hover:text-white">
              Suhbat
            </Link>
          </div>
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-white/40 sm:text-left">
          Diqqat: ushbu yordamchi umumiy hujjat loyihasini tayyorlashda ko&apos;maklashadi va
          professional yuridik maslahat o&apos;rnini bosmaydi. Murakkab yoki yuqori tavakkalli
          vaziyatlarda malakali advokat bilan shaxsan maslahatlashish tavsiya etiladi.
        </p>
      </div>
    </footer>
  );
}
