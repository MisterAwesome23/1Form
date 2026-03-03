import Link from "next/link";
import { Github } from "lucide-react";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Link href="/" className="text-sm font-semibold">
            {SITE.name}
          </Link>
          <p className="text-xs text-muted-foreground">
            Open source. Community driven. {SITE.tagline}.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/forms"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Forms
          </Link>
          <Link
            href="/about"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contribute"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Contribute
          </Link>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
