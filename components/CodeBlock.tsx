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

function extractLanguage(node: unknown): string | undefined {
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { className?: unknown } }).props;
    if (typeof props?.className === "string") {
      return props.className.match(/language-(\S+)/)?.[1];
    }
  }
  return undefined;
}

function CodeBlockHeader({ text, language }: { text: string; language?: string }) {
  return (
    <div className="code-block-header">
      <span>{language ?? "code"}</span>
      <CopyButton text={text} />
    </div>
  );
}

export function CodeBlock({ children, ...props }: ComponentProps<"pre">) {
  const text = extractText(children).replace(/\n$/, "");

  return (
    <div className="code-block">
      <CodeBlockHeader text={text} language={extractLanguage(children)} />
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
      <CodeBlockHeader text={code} language={language} />
      <pre>
        <code className={language ? `language-${language}` : undefined}>{code}</code>
      </pre>
    </div>
  );
}
