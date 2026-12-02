import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  description,
  example,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  example?: string;
}) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
      {example && <p className="mt-3 text-sm font-medium text-primary-dark">Example: {example}</p>}
    </article>
  );
}
