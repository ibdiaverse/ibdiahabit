import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { asset, navLinks, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src={asset("/images/logo.webp")} alt="" width={28} height={28} className="h-7 w-7 rounded-lg" />
              <span className="font-extrabold">{siteConfig.name}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-semibold text-muted hover:text-primary-dark">
                {l.label}
              </Link>
            ))}
            {siteConfig.supportEmail && (
              <a href={`mailto:${siteConfig.supportEmail}`} className="text-sm font-semibold text-muted hover:text-primary-dark">
                Support
              </a>
            )}
          </nav>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-xs text-muted">
          &copy; {year} {siteConfig.developer}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
