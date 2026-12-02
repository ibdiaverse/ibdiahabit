import Link from "next/link";
import { ArrowLeftRight, BanknoteX, CircleSlash, HardDrive, UserX, WifiOff } from "lucide-react";
import { Container } from "@/components/ui/Container";

const points = [
  { icon: WifiOff, label: "Offline-first experience" },
  { icon: UserX, label: "No account required" },
  { icon: CircleSlash, label: "No advertisements" },
  { icon: BanknoteX, label: "No in-app purchases" },
  { icon: HardDrive, label: "Local data storage" },
  { icon: ArrowLeftRight, label: "Data export and import" },
];

export function PrivacySection() {
  return (
    <section aria-labelledby="privacy-heading" className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-primary-light/60 px-6 py-10 sm:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="privacy-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Your habits. Your data.
            </h2>
            <p className="mt-3 text-base text-muted">
              IbdiaHabit is designed to work offline without requiring an account. Your habit data stays on your
              device, giving you control over your personal progress.
            </p>
          </div>
          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {points.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold">
                <Icon className="h-4 w-4 shrink-0 text-primary-dark" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/privacy-policy" className="text-sm font-bold text-primary-dark underline underline-offset-4 hover:text-ink">
              Read the Privacy Policy
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
