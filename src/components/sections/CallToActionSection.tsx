import { Container } from "@/components/ui/Container";
import { GooglePlayButton } from "@/components/ui/GooglePlayButton";

export function CallToActionSection() {
  return (
    <section aria-labelledby="cta-heading" className="border-t border-line bg-surface py-16 text-center sm:py-20">
      <Container>
        <h2 id="cta-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Small habits. <span className="text-primary-dark">Bigger you.</span>
        </h2>
        <p className="mt-3 text-base text-muted">Start building better habits, one day at a time.</p>
        <div className="mt-7">
          <GooglePlayButton />
        </div>
      </Container>
    </section>
  );
}
