import Link from "next/link";
import GoogleAuthButtons from "@/components/GoogleAuthButtons";
import ScalesIllustration from "@/components/illustrations/ScalesIllustration";

export default function SplashPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <ScalesIllustration className="mb-8 h-32 w-32 animate-float sm:h-40 sm:w-40" />

      <span className="mb-4 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70">
        Sun&apos;iy intellekt asosidagi huquqiy yordamchi
      </span>

      <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
        <span className="bg-gradient-to-br from-indigo-400 to-fuchsia-500 bg-clip-text text-transparent">
          Arizachi
        </span>
      </h1>
      <p className="mx-auto mt-4 max-w-md text-balance text-sm text-white/60 sm:text-base">
        Ariza, shikoyat, talabnoma va rasmiy murojaatlaringizni bir necha daqiqada tayyorlab
        beradigan aqlli yordamchi.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4">
        <GoogleAuthButtons />
        <Link href="/home" className="text-sm text-white/40 underline-offset-4 hover:text-white/70 hover:underline">
          Mehmon sifatida davom etish →
        </Link>
      </div>
    </main>
  );
}
