import TetrisPiece from "@/components/TetrisPiece";
import ContactForm from "./ContactForm";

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

      <ContactForm />
    </section>
  );
}
