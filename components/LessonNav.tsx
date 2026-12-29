"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TUTORIALS } from "@/lib/tutorials";

const linkClass =
  "rounded-2xl border border-line bg-panel/70 p-4 no-underline hover:border-teal";

export function LessonNav() {
  const pathname = usePathname();
  const index = TUTORIALS.findIndex((tutorial) => tutorial.href === pathname);
  if (index === -1) {
    return null;
  }

  const previous = TUTORIALS[index - 1];
  const next = TUTORIALS[index + 1];

  return (
    <nav
      aria-label="Lesson navigation"
      className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
    >
      {previous ? (
        <Link href={previous.href} className={linkClass}>
          <span className="block text-sm text-muted">Previous</span>
          {previous.title}
        </Link>
      ) : null}
      {next ? (
        <Link href={next.href} className={`${linkClass} sm:col-start-2 sm:text-right`}>
          <span className="block text-sm text-muted">Next</span>
          {next.title}
        </Link>
      ) : null}
    </nav>
  );
}
