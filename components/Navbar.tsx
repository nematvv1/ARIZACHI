"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import clsx from "clsx";

const LINKS = [
  { href: "/home", label: "Bosh sahifa" },
  { href: "/documents", label: "Hujjatlar" },
  { href: "/chat", label: "Suhbat" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07060c]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/home" className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-base shadow-lg">
            ⚖️
          </span>
          Arizachi
        </Link>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
          {LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active ? "bg-white text-black" : "text-white/60 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {status === "authenticated" && session?.user ? (
          <div className="flex items-center gap-3">
            {session.user.image && (
              <Image
                src={session.user.image}
                alt={session.user.name ?? "Foydalanuvchi"}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full border border-white/20"
              />
            )}
            <span className="hidden text-sm text-white/70 sm:inline">
              {session.user.name?.split(" ")[0]}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
            >
              Chiqish
            </button>
          </div>
        ) : (
          <button
            onClick={() => signIn("google", { callbackUrl: "/home" })}
            className="hidden rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(129,74,255,0.4)] transition-transform hover:scale-105 sm:inline-flex"
          >
            Google bilan kirish
          </button>
        )}
      </nav>
    </header>
  );
}
