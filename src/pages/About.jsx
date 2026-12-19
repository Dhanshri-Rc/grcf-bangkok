import { CheckCircle2, Globe2, Lightbulb, Handshake } from "lucide-react";
import { event, objectives } from "../data/conference";
import { PageHero, Heading, Reveal, CTA } from "../components/Shared";
import { OrganizerGrid } from "../components/PartnerGrid";
export default function About() {
  return (
    <>
      <PageHero
  title="About the conference"
  subtitle={event.fullName}
  backgroundImage={`${import.meta.env.BASE_URL}assets/images/about.png`}
/>
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <Reveal>
            <Heading label="Our purpose" title="Navigating the future" />
            <div className="space-y-5 text-slate-600">
              <p>
                The conference provides a forum for academics, researchers,
                policymakers, legal experts, entrepreneurs and industry
                professionals to share research, discuss emerging challenges and
                explore practical solutions.
              </p>
              <p>
                Rapid technological advances, economic transformation and
                evolving societal expectations reshape business, governance,
                education, science and human relationships. Addressing these
                interconnected issues requires interdisciplinary collaboration
                and evidence-based decisions.
              </p>
              <p>
                The conference encourages solutions that are economically
                viable, socially responsible, legally sound, ethically grounded
                and environmentally sustainable.
              </p>
            </div>
          </Reveal>
          <Reveal className="rounded-xl bg-navy p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-gold">
              Conference theme
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold">
              {event.theme}
            </h2>
            <p className="mt-5 text-white/75">
              Bridging academic knowledge and practical application.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="shell">
          <Heading label="Objectives" title="What we aim to achieve" />
          <div className="grid gap-4 md:grid-cols-2">
            {objectives.map((x) => (
              <Reveal
                className="flex items-start gap-3 rounded-lg border bg-white p-5"
                key={x}
              >
                <CheckCircle2 size={22} className="shrink-0 text-teal" />
                <p>{x}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <Heading
            label="Academic institutions"
            title="International collaboration"
          >
            The following institutions were named in the October 2026 conference
            handbook.
          </Heading>
          <OrganizerGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}
