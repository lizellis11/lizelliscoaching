import TetrisPiece from "@/components/TetrisPiece";
import Link from "next/link";

export const metadata = {
  title: "Coaching — Liz Ellis Coaching",
};

export default function CoachingPage() {
  const offerings = [
    {
      piece: "T",
      title: "1-on-1 Executive Coaching",
      description:
        "Six- or twelve-session engagements designed for leaders navigating transitions, team challenges, or career inflection points.",
      details: ["Bi-weekly 60-minute sessions", "Async support between sessions", "Custom action plans"],
    },
    {
      piece: "L",
      title: "Leadership Intensives",
      description:
        "A concentrated deep-dive for leaders who need clarity fast — ideal before a big decision, promotion, or org change.",
      details: ["Three sessions over two weeks", "360-degree assessment", "Decision framework deliverable"],
    },
    {
      piece: "J",
      title: "Team Workshops",
      description:
        "Interactive sessions for intact teams working through alignment, communication, or operational redesign.",
      details: ["Half-day or full-day formats", "Pre-work and follow-up included", "Up to 15 participants"],
    },
  ];

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <h1
        className="text-4xl font-bold tracking-tight sm:text-5xl"
        style={{ fontFamily: "var(--font-space)" }}
      >
        Coaching
      </h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-400">
        Every engagement is tailored. Here&apos;s where most clients start.
      </p>

      <div className="mt-14 space-y-10">
        {offerings.map((o) => (
          <div
            key={o.piece}
            className="rounded-xl border border-white/10 bg-white/5 p-8"
          >
            <div className="flex items-start gap-6">
              <div className="hidden shrink-0 sm:block">
                <TetrisPiece type={o.piece} size={1.1} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white">{o.title}</h2>
                <p className="mt-2 text-zinc-400">{o.description}</p>
                <ul className="mt-4 space-y-1 text-sm text-zinc-500">
                  {o.details.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/contact"
          className="rounded-full bg-purple-600 px-10 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
        >
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
