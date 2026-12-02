import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { asset, navLinks, siteConfig } from "@/config/site";

const linkClass = "text-sm font-semibold text-muted transition-colors hover:text-primary-dark";

function PlayCta({ className = "" }: { className?: string }) {
  const cls = `rounded-lg px-4 py-2 text-sm font-bold ${className}`;
  return siteConfig.playStoreUrl ? (
    <a
      href={siteConfig.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} bg-primary-dark text-white hover:bg-ink`}
    >
      Get the App
    </a>
  ) : (
    <span className={`${cls} border border-line text-muted`}>Coming Soon</span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
          <Image src={asset("/images/logo.webp")} alt="" width={32} height={32} className="h-8 w-8 rounded-lg" priority />
          <span className="text-lg font-extrabold tracking-tight">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <PlayCta />
        </nav>

        <details className="group relative md:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-line bg-surface [&::-webkit-details-marker]:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 flex w-56 flex-col gap-1 rounded-xl border border-line bg-surface p-2 shadow-md shadow-ink/5"
          >
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-primary-light">
                {l.label}
              </Link>
            ))}
            <PlayCta className="mt-1 text-center" />
          </nav>
        </details>
      </Container>
    </header>
  );
}
