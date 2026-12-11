import { colophon } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-border py-5 text-sm text-muted">
      <p>{colophon.rights}</p>
      <p>{colophon.domain}</p>
    </footer>
  );
}
