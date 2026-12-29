import Link from "next/link";
import type { ReactNode } from "react";
import { LessonNav } from "@/components/LessonNav";
import { TUTORIALS } from "@/lib/tutorials";

export default function TutorialLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell grid gap-8 py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="order-last min-w-0 border-t border-line pt-6 lg:order-first lg:sticky lg:top-24 lg:self-start lg:border-t-0 lg:pt-0">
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
      <article className="prose-kit min-w-0">
        {children}
        <LessonNav />
      </article>
    </div>
  );
}
