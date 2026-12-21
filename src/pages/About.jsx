import { CheckCircle2, ArrowRight } from "lucide-react";
import { event, objectives, asset } from "../data/conference";
import { PageHero, Heading, Reveal, CTA } from "../components/Shared";
import { OrganizerGrid } from "../components/PartnerGrid";

export default function About() {
  return (
    <>
      {/* Hero Section */}

      <PageHero
        title="About the conference"
        subtitle={event.fullName}
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/about.webp`}
      />

      {/* About the Conference */}

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <Reveal>
            <Heading
              label="Our purpose"
              title="Navigating the future"
            />

            <div className="space-y-5 text-slate-600">
              <p>
                The conference provides a forum for academics, researchers,
                policymakers, legal experts, entrepreneurs and industry
                professionals to share research, discuss emerging challenges
                and explore practical solutions.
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

      {/* Objectives Section */}

      <section className="section bg-cream">
        <div className="shell">
          <Heading
            label="Objectives"
            title="What we aim to achieve"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {objectives.map((x) => (
              <Reveal
                className="flex items-start gap-3 rounded-lg border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-md"
                key={x}
              >
                <CheckCircle2
                  size={22}
                  className="shrink-0 text-teal"
                />

                <p>{x}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Institutions */}

      <section className="section">
        <div className="shell">
          <Heading
            label="Academic institutions"
            title="International collaboration"
          >
            The following institutions were named in the October 2026
            conference handbook.
          </Heading>

          <OrganizerGrid />
        </div>
      </section>

      {/* Publication Partner Section */}

      <section className="bg-cream py-8 md:py-6">
        <div className="shell">
          <Reveal>
            <div className="group relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:shadow-lg">

              {/* Background Image */}

              <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[65%]">
                <img
                  src={asset("logos/logo-142.webp")}
                  alt=""
                  className="h-full w-full object-cover object-right opacity-40 transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Background Gradient */}

              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/95 to-white/60" />

              {/* Content */}

              <div className="grid items-center gap-7 px-6 py-8 sm:px-8 md:grid-cols-[160px_1fr] md:gap-10 md:px-10 md:py-8 lg:grid-cols-[190px_1fr] lg:px-12">

                {/* Partner Logo */}

                <div className="flex items-center justify-center">
                  <img
                    src={asset("logos/logo-142.webp")}
                    alt="Researcher Connect"
                    loading="lazy"
                    className="h-28 w-36 object-contain transition-transform duration-500 group-hover:scale-105 sm:h-36 sm:w-40 lg:h-40 lg:w-44"
                  />
                </div>

                {/* Partner Information */}

                <div className="min-w-0 text-center md:text-left">
                  <p className="mb-1 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.17em] text-teal md:justify-start">
                    <span className="h-[2px] w-8 bg-gold" />
                    Publication Partner
                    <span className="h-px w-8 bg-gold/60" />
                  </p>

                  <h2 className="font-display text-3xl font-bold leading-tight text-navy md:text-3xl">
                    Researcher Connect
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base md:leading-6.5">
                    Researcher Connect Innovation and Impact Private Limited
                    (RCI Pvt. Ltd.) is a global organization committed to
                    advancing research, innovation, and academic excellence.
                    Through conferences, publications, training programs, and
                    international collaborations, RCI connects researchers,
                    academicians, industry professionals, and students to
                    foster knowledge sharing and create meaningful societal
                    impact.
                  </p>

                  <a
                    href="https://researcherconnect.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn mt-3 inline-flex items-center justify-center gap-3 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal hover:shadow-md"
                  >
                    Learn More

                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              {/* Bottom Accent */}

              {/* <div className="h-1 bg-gradient-to-r from-navy via-teal to-gold" /> */}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Call to Action */}

      <CTA />
    </>
  );
}