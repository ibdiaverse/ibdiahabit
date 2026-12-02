import { CircleCheck, Clock, Hash } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const types = [
  { icon: CircleCheck, title: "Yes/No", description: "Track whether you completed an activity.", example: "Help someone today." },
  { icon: Hash, title: "Counter", description: "Track measurable daily targets.", example: "Read 20 pages." },
  { icon: Clock, title: "Duration", description: "Track time-based activities.", example: "Exercise for 30 minutes." },
];

export function HabitTypesSection() {
  return (
    <section aria-labelledby="types-heading" className="pb-16 sm:pb-20">
      <Container>
        <SectionHeading id="types-heading" title="Your habits. Your way." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {types.map((t) => (
            <FeatureCard key={t.title} {...t} />
          ))}
        </div>
      </Container>
    </section>
  );
}
