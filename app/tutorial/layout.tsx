import Link from "next/link";
import type { ReactNode } from "react";
import { TUTORIALS } from "@/lib/tutorials";

export default function TutorialLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell grid gap-8 py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 text-sm uppercase tracking-[0.18em] text-teal">
          Tutorial
        </p>
        <nav className="flex flex-col gap-2" aria-label="Tutorial pages">
          <Link href="/tutorial" className="text-muted hover:text-text">
            Overview
          </Link>
          {TUTORIALS.map((tutorial, index) => (
            <Link
              key={tutorial.slug}
              href={tutorial.href}
              className="text-muted hover:text-text"
            >
              {index + 1}. {tutorial.title}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="prose-kit min-w-0">{children}</article>
    </div>
  );
}
