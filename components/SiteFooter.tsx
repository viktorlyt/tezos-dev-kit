import { REPO_URL, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="site-shell flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{SITE_NAME} is a proof of concept under the MIT license.</p>
        <div className="flex flex-wrap gap-4">
          <a href={REPO_URL} className="hover:text-text">
            GitHub repository
          </a>
          <a href="https://docs.etherlink.com/" className="hover:text-text">
            Etherlink docs
          </a>
          <a href="https://docs.tezos.com/" className="hover:text-text">
            Tezos docs
          </a>
        </div>
      </div>
    </footer>
  );
}
