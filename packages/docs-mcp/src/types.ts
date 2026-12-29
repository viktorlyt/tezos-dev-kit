export type DocSource = "tezos" | "etherlink";

export type DocPage = {
  url: string;
  title: string;
  source: DocSource;
  text: string;
};

export type DocSection = {
  id: string;
  source: DocSource;
  title: string;
  heading: string;
  url: string;
  text: string;
};

export type DocsIndex = {
  generatedAt: string;
  sample: boolean;
  pages: DocPage[];
  sections: DocSection[];
};

export type SearchHit = {
  title: string;
  heading: string;
  snippet: string;
  url: string;
  source: DocSource;
  score: number;
};
