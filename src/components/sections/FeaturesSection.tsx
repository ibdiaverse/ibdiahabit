import { Bell, CalendarDays, ChartColumn, DatabaseBackup, ListChecks, Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { icon: ListChecks, title: "Daily Habit Tracking", description: "Track Yes/No, Counter, and Duration habits with flexible daily targets." },
  { icon: CalendarDays, title: "Habit Calendar", description: "View completed, partial, and missed habits in an intuitive calendar." },
  { icon: ChartColumn, title: "Progress & Statistics", description: "Monitor completion rates, streaks, weekly progress, and individual habit performance." },
  { icon: Bell, title: "Reminders & Alarms", description: "Set personalized reminders and alarms to stay consistent." },
  { icon: Trophy, title: "Achievements", description: "Celebrate small wins and unlock achievements as you progress." },
  { icon: DatabaseBackup, title: "Backup & Restore", description: "Export and import your habit data whenever needed." },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-heading" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="features-heading"
          title="Everything you need to build better habits"
          description="Simple tools to help you stay consistent and make meaningful progress every day."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}
