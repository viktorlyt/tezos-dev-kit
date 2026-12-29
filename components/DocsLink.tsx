export function DocsLink({ href }: { href: string }) {
  return (
    <p className="docs-link">
      <a href={href} target="_blank" rel="noreferrer">
        Read more in the official docs
      </a>
    </p>
  );
}
