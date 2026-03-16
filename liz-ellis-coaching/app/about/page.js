import TetrisPiece from "@/components/TetrisPiece";

export const metadata = {
  title: "About — Liz Ellis Coaching",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      {/* Decorative piece */}
      <div className="mb-8 opacity-30">
        <TetrisPiece type="T" size={1.2} />
      </div>

      <h1
        className="text-4xl font-bold tracking-tight sm:text-5xl"
        style={{ fontFamily: "var(--font-space)" }}
      >
        About Liz
      </h1>

      <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-400">
        <p>
          I&apos;m a certified executive coach and Chief of Operations with over a
          decade of experience in the film distribution industry. I&apos;ve built
          and led teams through high-stakes launches, organizational redesigns,
          and the kind of operational chaos that teaches you more than any
          textbook.
        </p>
        <p>
          My coaching philosophy borrows from an unexpected place: Tetris. Every
          career is a board full of incoming pieces — roles, decisions,
          relationships, ambitions. The game isn&apos;t about getting perfect
          pieces. It&apos;s about placing the ones you have with intention.
        </p>
        <p>
          I work with mid-career and senior leaders who are smart, driven, and
          stuck. Together, we clear lines, open up space, and build momentum
          toward what&apos;s next.
        </p>
      </div>

      {/* Values row */}
      <div className="mt-16 grid gap-8 sm:grid-cols-3">
        {[
          { piece: "I", title: "Clarity", text: "Cut through noise and find the straight line forward." },
          { piece: "S", title: "Adaptability", text: "Work with the pieces you're given, not the ones you wish you had." },
          { piece: "O", title: "Foundation", text: "Build stable ground so you can take bigger risks." },
        ].map((v) => (
          <div key={v.piece} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4">
              <TetrisPiece type={v.piece} size={0.8} />
            </div>
            <h3 className="text-lg font-semibold text-white">{v.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
