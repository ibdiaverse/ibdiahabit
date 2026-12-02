import { Play } from "lucide-react";
import { siteConfig } from "@/config/site";

export function GooglePlayButton({ label = "Get it on Google Play" }: { label?: string }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors";
  if (!siteConfig.playStoreUrl) {
    return (
      <span
        role="status"
        className={`${base} cursor-not-allowed border border-line bg-surface text-muted`}
      >
        <Play className="h-4 w-4" aria-hidden="true" />
        Coming soon on Google Play
      </span>
    );
  }
  return (
    <a
      href={siteConfig.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-primary-dark text-white hover:bg-ink`}
    >
      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
      {label}
    </a>
  );
}
