import { BanknoteX, CircleSlash, UserX, WifiOff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GooglePlayButton } from "@/components/ui/GooglePlayButton";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { screenshotSrc, screenshots } from "@/config/site";

const benefits = [
  { icon: WifiOff, label: "Works Offline" },
  { icon: UserX, label: "No Registration" },
  { icon: CircleSlash, label: "No Ads" },
  { icon: BanknoteX, label: "No In-App Purchases" },
];

export function HeroSection() {
  const home = screenshots[0];
  const calendar = screenshots[1];
  return (
    <section className="overflow-hidden bg-primary-light/50">
      <Container className="grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="inline-block rounded-full bg-primary-light px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-dark">
            Your daily habit tracker
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Build better habits.
            <br />
            <span className="text-primary-dark">Stay consistent.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            IbdiaHabit is a simple, free, and offline habit tracker that helps you build positive habits, track your
            daily progress, and achieve your personal goals.
          </p>
          <div className="mt-7">
            <GooglePlayButton />
          </div>
          <ul className="mt-7 grid max-w-md grid-cols-2 gap-x-4 gap-y-3">
            {benefits.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold">
                <Icon className="h-4 w-4 shrink-0 text-primary-dark" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start justify-center gap-4 sm:gap-6" aria-label="App preview">
          <PhoneMockup
            src={screenshotSrc(home.key)}
            alt={home.alt}
            priority
            className="animate-float w-[44%] max-w-[210px]"
          />
          <PhoneMockup
            src={screenshotSrc(calendar.key)}
            alt={calendar.alt}
            priority
            className="animate-float-delay mt-10 w-[44%] max-w-[210px]"
          />
        </div>
      </Container>
    </section>
  );
}
