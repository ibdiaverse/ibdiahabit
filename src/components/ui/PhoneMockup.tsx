import Image from "next/image";
import { siteConfig } from "@/config/site";

export function PhoneMockup({
  src,
  alt,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 220px, 60vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const { width, height } = siteConfig.screenshotSize;
  return (
    <div
      className={`relative rounded-[2rem] border border-ink/80 bg-ink p-[5px] shadow-lg shadow-ink/10 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[11px] z-10 h-2 w-2 -translate-x-1/2 rounded-full bg-ink"
      />
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full rounded-[1.65rem] bg-surface"
      />
    </div>
  );
}
