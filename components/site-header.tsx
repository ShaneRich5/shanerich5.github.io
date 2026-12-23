import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-baseline justify-between gap-6 px-6 py-5">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight hover:text-accent"
        >
          {site.name}
        </Link>
        <nav className="flex gap-5 text-sm">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
