import type { Metadata } from "next";
import Link from "next/link";
import { TUTORIALS } from "@/lib/tutorials";

export const metadata: Metadata = {
  title: "Tutorial",
};

export default function TutorialIndexPage() {
  return (
    <div>
      <h1>Tutorial</h1>
      <p>
        These pages walk through a small Etherlink path with Next.js, wagmi, and
        viem, then a short Tezos L1 path with Taquito. Each page links to the
        matching official documentation.
      </p>
      <ol>
        {TUTORIALS.map((tutorial) => (
          <li key={tutorial.slug}>
            <Link href={tutorial.href}>{tutorial.title}</Link>
            {" — "}
            {tutorial.summary}
          </li>
        ))}
      </ol>
    </div>
  );
}
