"use client";

import { signIn } from "next-auth/react";
import GoogleIcon from "./GoogleIcon";

export default function GoogleAuthButtons() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <button
        onClick={() => signIn("google", { callbackUrl: "/home" })}
        className="flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-lg transition-transform hover:scale-105"
      >
        <GoogleIcon className="h-5 w-5" />
        Google orqali kirish
      </button>
      <button
        onClick={() => signIn("google", { callbackUrl: "/home" })}
        className="flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
      >
        <GoogleIcon className="h-5 w-5" />
        Google orqali ro&apos;yxatdan o&apos;tish
      </button>
    </div>
  );
}
