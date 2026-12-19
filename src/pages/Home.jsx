import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Globe2,
  Users,
  BookOpenCheck,
  GraduationCap,
} from "lucide-react";
import { event, countries, asset } from "../data/conference";
import { Reveal, Heading, CTA, Note } from "../components/Shared";
import { OrganizerGrid } from "../components/PartnerGrid";
import TrackGrid from "../components/TrackGrid";
export default function Home() {
  return (
    <>
      <section className="hero-photo relative overflow-hidden text-white">
        <div className="shell grid min-h-[570px] items-center py-16 lg:min-h-[500px] lg:grid-cols-[1fr_220px] lg:gap-16">
          <Reveal>
            <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-gold">
              <span className="h-px w-9 bg-gold" /> International Conference ·
              Bangkok, Thailand
            </p>
            <h1 className="max-w-4xl font-display text-[clamp(2.8rem,6vw,3.6rem)] font-bold leading-[1.06] tracking-tight">
              Global Business &amp;
              <br className="hidden lg:block" /> Emerging Challenges{" "}
              <span className="text-gold">2027</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
              Management, Humanities, Law, Science &amp; Technology
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
              {event.theme}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/registration" className="btn-gold">
                Register your interest <ArrowRight size={18} />
              </Link>
              <Link to="/call-for-papers" className="btn-outline">
                Call for papers
              </Link>
            </div>
          </Reveal>
          <Reveal
            className="mt-10 max-w-sm rounded-xl border border-white/30 bg-navy/60 p-6 backdrop-blur-sm lg:mt-0"
            delay={0.1}
          >
            <span className="text-xs font-semibold uppercase tracking-[.18em] text-gold">
              Conference dates
            </span>
            <div className="mt-2 font-display text-5xl font-bold text-white">
              04–05
            </div>
            <div className="text-lg font-semibold">May 2027</div>
            <div className="my-5 h-px bg-white/25" />
            <MapPin size={25} className="mb-2 text-gold" />
            <div className="font-bold">{event.venue}</div>
            <div className="text-sm text-white/75">{event.city}</div>
            <Link
              to="/venue"
              className="mt-4 flex items-center gap-1 text-sm font-bold text-gold hover:underline"
            >
              Explore venue <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="border-b border-slate-200 bg-cream">
        <div className="shell grid grid-cols-2 gap-4 py-7 lg:grid-cols-4">
          {[
            [CalendarDays, "2 days", "Interdisciplinary exchange"],
            [BookOpenCheck, "5 focus areas", "Research & innovation"],
            [Globe2, "Global dialogue", "International academic network"],
            [Users, "Academic community", "Scholars & professionals"],
          ].map(([Icon, a, b]) => (
            <div className="flex items-center gap-3" key={a}>
              <Icon className="shrink-0 text-teal" size={28} />
              <div>
                <div className="font-bold text-navy">{a}</div>
                <div className="text-xs text-slate-500">{b}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <Reveal>
            <Heading
              label="Academic collaboration"
              title="Connecting institutions across borders"
            >
              Organising and collaborating institutions represented in the 2026
              handbook. Participation for May 2027 is subject to confirmation.
            </Heading>
            <OrganizerGrid />
            {/* <Link to="/partners" className="btn-light mt-7">
              View all academic partners <ArrowRight size={16} />
            </Link> */}
          </Reveal>
        </div>
      </section>
      <section className="bg-cream section">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={asset("images/bangkok.webp")}
                alt="Illustrative Bangkok river and skyline"
                className="h-[340px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
          <Reveal>
            <Heading
              label="About the conference"
              title="Research that responds to a changing world"
            >
              The conference fosters international dialogue, interdisciplinary
              learning and practical solutions to complex global business and
              societal challenges.
            </Heading>
            <p className="mb-6 text-slate-600">
              Meet researchers, academics, legal professionals, policymakers,
              industry leaders and technologists to exchange research and
              explore sustainable, inclusive development.
            </p>
            <Link to="/about" className="btn-dark">
              Discover the conference <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <Reveal>
            <Heading
              label="Conference themes"
              title="Explore the research areas"
            >
              A multidisciplinary programme that bridges scholarship and
              practice.
            </Heading>
            <TrackGrid />
            {/* <Link to="/tracks" className="btn-light mt-7">
              Explore all tracks <ArrowRight size={17} />
            </Link> */}
          </Reveal>
        </div>
      </section>
      {/* <section className="bg-cream py-14">
        <div className="shell">
          <Reveal>
            <Heading
              label="Global participation"
              title="A truly international exchange"
            >
              Countries represented in the previous edition.
            </Heading>
            <div className="flex flex-wrap gap-3">
              {countries.map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section> */}
      <CTA />
    </>
  );
}
