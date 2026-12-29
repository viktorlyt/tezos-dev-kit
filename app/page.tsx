import Link from "next/link";
import { REPO_URL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const CARDS = [
  {
    href: "/tutorial",
    title: "Tutorial",
    body: "A short Next.js path for Etherlink with wagmi and viem, plus a short Tezos L1 path with Taquito.",
  },
  {
    href: "/about#starter",
    title: "Starter template",
    body: "A Next.js Etherlink starter with wallet connect, a counter read, and a write button, plus a tiny Taquito script.",
  },
  {
    href: "/mcp",
    title: "Docs MCP server",
    body: "A read-only local MCP server that searches the public Tezos and Etherlink docs and always returns the source link.",
  },
] as const;

export default function HomePage() {
  return (
    <main className="site-shell py-12 sm:py-16">
      <p className="mb-4 text-sm uppercase tracking-[0.22em] text-teal">
        Proof of concept
      </p>
      <h1 className="max-w-3xl font-serif text-5xl tracking-tight sm:text-6xl">
        {SITE_NAME}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        {SITE_DESCRIPTION}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/tutorial"
          className="rounded-full bg-teal px-5 py-2.5 font-medium text-[#101614]"
        >
          Start the tutorial
        </Link>
        <Link
          href="/demo"
          className="rounded-full border border-line px-5 py-2.5 text-text"
        >
          Open the live demo
        </Link>
        <a
          href={REPO_URL}
          className="rounded-full border border-line px-5 py-2.5 text-text"
        >
          View on GitHub
        </a>
      </div>

      <section className="mt-14 grid gap-4 md:grid-cols-3">
        {CARDS.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="rounded-3xl border border-line bg-panel/80 p-6 shadow-[var(--shadow)] transition hover:border-teal"
          >
            <h2 className="font-serif text-2xl">{card.title}</h2>
            <p className="mt-3 leading-7 text-muted">{card.body}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
