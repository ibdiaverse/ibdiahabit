import { Container } from "@/components/ui/Container";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { screenshotSrc, screenshots } from "@/config/site";

export function ScreenshotsSection() {
  return (
    <section aria-labelledby="screens-heading" className="border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading id="screens-heading" title="Simple by design" />
      </Container>
      <div
        role="region"
        aria-label="App screenshots"
        tabIndex={0}
        className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:justify-center"
      >
        {screenshots.map((s) => (
          <figure key={s.key} className="w-[200px] shrink-0 snap-center sm:w-[210px]">
            <PhoneMockup src={screenshotSrc(s.key)} alt={s.alt} sizes="210px" />
            <figcaption className="mt-3 text-center text-sm font-semibold text-muted">{s.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
