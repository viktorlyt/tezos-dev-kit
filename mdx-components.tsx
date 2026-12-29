import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "@/components/CodeBlock";
import { DocsLink } from "@/components/DocsLink";

const components: MDXComponents = {
  pre: (props) => <CodeBlock {...props} />,
  DocsLink,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
