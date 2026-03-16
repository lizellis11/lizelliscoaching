import TetrisPiece from "@/components/TetrisPiece";

export const metadata = {
  title: "Contact — Liz Ellis Coaching",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <div className="mb-8 opacity-30">
        <TetrisPiece type="S" size={1.2} />
      </div>

      <h1
        className="text-4xl font-bold tracking-tight sm:text-5xl"
        style={{ fontFamily: "var(--font-space)" }}
      >
        Let&apos;s Connect
      </h1>
      <p className="mt-4 text-lg text-zinc-400">
        Ready to start? Have questions? Drop me a note and I&apos;ll be in touch
        within two business days.
      </p>

      <form className="mt-12 space-y-6" action="#" method="POST">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-zinc-300">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-zinc-300">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-600 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            placeholder="Tell me a bit about what you're looking for..."
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-purple-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
