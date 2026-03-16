"use client";

import TetrisPiece from "@/components/TetrisPiece";
import Link from "next/link";

/* Decorative floating Tetris pieces behind the hero */
function FloatingPieces() {
  const pieces = [
    { type: "L", top: "6%",  left: "3%",  size: 1.4, rotate: 20,  opacity: 0.18 },
    { type: "T", top: "12%", right: "5%", size: 1.1, rotate: -15, opacity: 0.15 },
    { type: "S", top: "38%", left: "1%",  size: 0.9, rotate: 30,  opacity: 0.12 },
    { type: "O", top: "55%", right: "3%", size: 1.3, rotate: 0,   opacity: 0.16 },
    { type: "I", top: "72%", left: "4%",  size: 1.0, rotate: -30, opacity: 0.10 },
    { type: "Z", top: "80%", right: "6%", size: 1.2, rotate: 10,  opacity: 0.14 },
    { type: "J", top: "28%", left: "2%",  size: 0.8, rotate: -20, opacity: 0.11 },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {pieces.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            right: p.right,
            opacity: p.opacity,
            transform: `rotate(${p.rotate}deg)`,
            animation: `float${i % 3} ${6 + i}s ease-in-out infinite alternate`,
          }}
        >
          <TetrisPiece type={p.type} size={p.size} />
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-6">
      <FloatingPieces />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h1
          className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl"
          style={{ fontFamily: "var(--font-space)" }}
        >
          Every piece has a place.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">
          I help leaders clear the noise, find their edge, and build careers that
          actually fit — one move at a time.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/coaching"
            className="rounded-full bg-purple-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
          >
            Start Coaching
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
