import type { Metadata } from "next";

import { site } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="reading-width space-y-6">
      <header className="page-heading">
        <h1>Contact Me</h1>
        <p>
          I&apos;m always happy to connect for research, collaboration, or just
          to chat about any shared interests.
        </p>
      </header>
      <div className="site-panel p-5 sm:p-6">
        <ContactForm />
        <p className="mt-6 border-t border-border pt-4 text-sm text-muted">
          <strong className="text-foreground">Email:</strong>{" "}
          <a href={site.socials.email} className="text-link wrap-anywhere">
            {site.email}
          </a>
        </p>
      </div>
    </div>
  );
}
