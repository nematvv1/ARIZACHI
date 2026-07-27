"use client";

import { motion } from "framer-motion";

export default function BackgroundScene() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [perspective:1200px]"
    >
      <div className="absolute left-1/2 top-[-10%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[120px]" />
      <div className="absolute right-[10%] top-[15%] h-[320px] w-[320px] rounded-full bg-fuchsia-600/15 blur-[110px]" />
      <div className="absolute left-[5%] top-[55%] h-[280px] w-[280px] rounded-full bg-cyan-500/10 blur-[100px]" />
      <motion.div
        animate={{ rotateX: [0, 8, 0], rotateY: [0, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[10%] h-24 w-24 rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-xl [transform-style:preserve-3d]"
      />
      <motion.div
        animate={{ rotateX: [0, -10, 0], rotateY: [0, 10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute left-[10%] top-[35%] h-16 w-16 rounded-xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-xl [transform-style:preserve-3d]"
      />
    </div>
  );
}
