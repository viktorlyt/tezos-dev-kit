import type { ComponentProps } from "react";
import { CopyButton } from "@/components/CopyButton";

function extractText(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: unknown } }).props;
    return extractText(props?.children);
  }
  return "";
}

export function CodeBlock({ children, ...props }: ComponentProps<"pre">) {
  const text = extractText(children).replace(/\n$/, "");

  return (
    <div className="code-block">
      <CopyButton text={text} />
      <pre {...props}>{children}</pre>
    </div>
  );
}

export function StaticCodeBlock({
  code,
  language,
}: {
  code: string;
  language?: string;
}) {
  return (
    <div className="code-block">
      <CopyButton text={code} />
      <pre>
        <code className={language ? `language-${language}` : undefined}>{code}</code>
      </pre>
    </div>
  );
}
