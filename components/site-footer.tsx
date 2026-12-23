import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex flex-wrap gap-4">
          {site.elsewhere.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
              target="_blank"
              rel="me noreferrer"
            >
              {link.label}
            </a>
          ))}
          <Link href="/rss.xml" className="transition-colors hover:text-foreground">
            RSS
          </Link>
        </div>
      </div>
    </footer>
  );
}
