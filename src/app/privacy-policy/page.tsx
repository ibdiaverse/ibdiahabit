import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { absoluteUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}, the free offline, ad-free habit tracker by ${siteConfig.developer}.`,
  alternates: { canonical: absoluteUrl("/privacy-policy/") },
  openGraph: { url: absoluteUrl("/privacy-policy/"), title: `Privacy Policy | ${siteConfig.name}` },
};

/** Marks information that must be filled in before publishing. */
function Verify({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-yellow-100 px-1 font-semibold text-ink">[TO CONFIRM: {children}]</mark>;
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`s${n}`} className="mt-10">
      <h2 id={`s${n}`} className="text-xl font-bold text-ink">
        {n}. {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-ink">
        {children}
      </div>
    </section>
  );
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export default function PrivacyPolicyPage() {
  const date = siteConfig.privacyEffectiveDate;
  const email = siteConfig.supportEmail;
  const { name, developer } = siteConfig;

  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Privacy Policy</h1>

      <div className="mt-8 rounded-2xl border border-line bg-primary-light/50 p-5">
        <h2 className="text-base font-bold text-ink">Summary</h2>
        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted [&_li]:ml-5 [&_li]:list-disc">
          <li>{name} is an offline-first habit tracker. No account or registration is needed.</li>
          <li>Your habits and progress are stored on your device.</li>
          <li>The app shows no advertisements and has no in-app purchases.</li>
          <li>You can export and import your data. Backup files are yours to store and share.</li>
          <li>You can delete your data at any time.</li>
        </ul>
      </div>

      <Section n={1} title="Introduction">
        <p>
          This Privacy Policy explains how the {name} Android application (the &ldquo;App&rdquo;), developed by{" "}
          {developer}, handles your information. It also explains how this website (the &ldquo;Website&rdquo;)
          handles information. The App and the Website are separate, and each is described below where their
          practices differ.
        </p>
        <p>
          By using the App you agree to this Privacy Policy. If you do not agree, please do not use the App.
        </p>
      </Section>

      <Section n={2} title="Information Collection">
        <p>
          <strong>No account, no personal profile.</strong> The App does not ask you to register, sign in, or provide
          your name, email address, phone number or any other personal identifier.
        </p>
        <p>
          <strong>Information you enter.</strong> To work, the App stores what you choose to enter, such as:
        </p>
        <ul>
          <li>habit names, categories, icons, colours and goals (Yes/No, Counter or Duration targets);</li>
          <li>daily completion records, streaks, statistics and achievement progress;</li>
          <li>reminder and alarm times; and</li>
          <li>app preferences, such as appearance (light, dark or system), reminder style and first day of the week.</li>
        </ul>
        <p>
          This information stays on your device and is used only to provide the App&rsquo;s features.{" "}
          {developer} does not receive it, and the App does not include advertising or user-tracking features.
        </p>
        <p>
          <strong>The Website.</strong> The Website is a static informational site. It has no accounts, forms,
          database, analytics or tracking scripts. Like most websites, the hosting provider may automatically process
          technical data, such as IP address, browser type and requested page, in standard server logs in order to
          deliver the site and keep it secure. That processing is governed by the hosting provider&rsquo;s own
          policies and is separate from the App.
        </p>
      </Section>

      <Section n={3} title="Local Data Storage">
        <p>
          All habit data is stored locally on your device in an SQLite database inside the App&rsquo;s private storage.
          You can create, edit and delete habits and records inside the App whenever you wish.
        </p>
        <p>
          Your data is protected by your device&rsquo;s own security, such as the screen lock and Android&rsquo;s
          application sandbox. We recommend keeping your device updated and locked. If you use Android&rsquo;s system
          backup or device-to-device transfer features, your device or Google account settings may include
          app data in those backups according to your device configuration; those features are provided and
          controlled by Android and Google, not by {developer}.
        </p>
      </Section>

      <Section n={4} title="Internet Connectivity">
        <p>
          {name} is designed to work fully offline. Creating habits, tracking progress, viewing the calendar and
          statistics, setting reminders, and backing up or restoring data do not require an internet connection, and
          the App does not send your habit data to any server operated by {developer}.
        </p>
      </Section>

      <Section n={5} title="Notifications and Alarm Permissions">
        <p>
          The App can remind you about habits with local notifications or alarms. These are scheduled and shown by
          your device; no server is involved. To do this, Android may ask you to allow:
        </p>
        <ul>
          <li>
            <strong>Notifications</strong>, so the App can show habit reminders; and
          </li>
          <li>
            <strong>Alarms and reminders / exact alarms</strong>, so reminders can fire at the time you choose, and
            the App can reschedule them after your device restarts.
          </li>
        </ul>
        <p>
          These permissions are used only for your reminders. You can turn them off at any time in your
          device&rsquo;s system settings, but reminders may then not appear or may not be on time.
        </p>
      </Section>

      <Section n={6} title="Data Backup and Restore">
        <p>
          The App lets you <strong>export</strong> your habit data to a file (in JSON format) and{" "}
          <strong>import</strong> it again, for example to move to a new phone or to restore after reinstalling.
        </p>
        <ul>
          <li>Backup files are created only when you choose to export, and they are saved where you choose.</li>
          <li>
            {developer} does not receive, store or have access to your backup files. They are fully managed by you.
          </li>
          <li>
            You may store or share a backup file through any app or service you select (for example, a file manager,
            cloud storage, email or a messaging app). Those apps and services have their own privacy practices, which
            we do not control.
          </li>
          <li>
            A backup file contains your habit data in a readable form and may not be encrypted. Anyone who obtains the
            file may be able to read it, so keep it in a safe place and share it only with people and services you
            trust.
          </li>
          <li>
            Importing a file replaces or adds to the data in the App, depending on the option you pick. Only import
            files you created yourself or that come from a source you trust.
          </li>
        </ul>
      </Section>

      <Section n={7} title="Third-Party Services">
        <p>
          The App does not integrate third-party advertising, analytics or tracking services. The App is distributed
          through Google Play, and your download and installation are subject to Google&rsquo;s terms and{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-dark underline"
          >
            Privacy Policy
          </a>
          . Google may collect information about your use of Google Play and your device under its own policies.
        </p>
        <p>
          The App uses standard Android system components (such as the notification and alarm services and the file
          picker). These are provided by your operating system.
        </p>
      </Section>

      <Section n={8} title="Advertising and In-App Purchases">
        <p>
          {name} is free to use. The App does <strong>not</strong> display advertisements, does not use advertising
          identifiers, and does <strong>not</strong> offer in-app purchases or subscriptions.
        </p>
      </Section>

      <Section n={9} title="Data Retention and Deletion">
        <p>
          Your data stays on your device for as long as you keep it. You control it entirely:
        </p>
        <ul>
          <li>Delete individual habits or records inside the App at any time.</li>
          <li>
            Uninstall the App, or clear its storage in Android settings, to remove all locally stored App data from
            your device.
          </li>
          <li>
            Delete any exported backup files yourself, including copies you saved to or shared with other apps and
            services. They are not removed automatically when you uninstall the App.
          </li>
        </ul>
        <p>
          Because {developer} does not hold copies of your habit data, we cannot recover it for you if it is lost.
          Regular backups are recommended.
        </p>
      </Section>

      <Section n={10} title="Children&rsquo;s Privacy">
        <p>
          The App does not require an account and does not ask users, including children, for personal information.
          We do not knowingly collect personal information from anyone. Because habit data stays on the device, a
          parent or guardian can review or delete it directly in the App or by uninstalling it. If you believe a
          child has provided personal information to us in some way, please contact us and we will help resolve it.
        </p>
      </Section>

      <Section n={11} title="Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time, for example if the App&rsquo;s features change. The
          updated version will be posted on this page with a new effective date. Continued use of the App after a
          change means you accept the updated policy, so please review this page periodically.
        </p>
      </Section>

      <Section n={12} title="Contact Information">
        <p>
          If you have questions or requests about this Privacy Policy or the App, contact {developer}
          {email ? (
            <>
              {" "}
              at{" "}
              <a className="font-semibold text-primary-dark underline" href={`mailto:${email}`}>
                {email}
              </a>
              .
            </>
          ) : (
            <>
              {" "}
              at <Verify>verified support email address</Verify>.
            </>
          )}
        </p>
      </Section>
    </Container>
  );
}
