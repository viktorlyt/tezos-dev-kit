"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, REPO_URL, SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="site-shell flex items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-text"
          onClick={() => setOpen(false)}
        >
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "text-teal" : "text-muted hover:text-text"}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={REPO_URL}
            className="rounded-full border border-line px-3 py-1.5 text-sm text-text hover:border-teal"
          >
            GitHub
          </a>
        </nav>

        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="site-shell flex flex-col gap-3 border-t border-line py-4 md:hidden"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-text"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={REPO_URL}
            className="text-teal"
            onClick={() => setOpen(false)}
          >
            GitHub
          </a>
        </nav>
      ) : null}
    </header>
  );
}
