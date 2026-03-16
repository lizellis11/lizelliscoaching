import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

/* Primary body font */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/* Accent font for headings */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata = {
  title: "Liz Ellis Coaching",
  description: "Unlock your next level with Liz Ellis — executive coach, operations leader, and Tetris enthusiast.",
};

function Nav() {
  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Coaching", href: "/coaching" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / brand */}
        <Link href="/" className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: "var(--font-space)" }}>
          Liz Ellis
        </Link>

        {/* Nav links */}
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 px-6 py-10 text-center text-sm text-zinc-500">
      <p>&copy; {new Date().getFullYear()} Liz Ellis Coaching. All rights reserved.</p>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-zinc-950 font-sans text-white antialiased`} style={{ fontFamily: "var(--font-inter)" }}>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
