import { useState } from "react";
import { CalendarDays, Clock, Download } from "lucide-react";
import { program, asset } from "../data/conference";
import { PageHero, Heading, CTA, Note } from "../components/Shared";
export default function Programme() {
  const [day, setDay] = useState(0);
  return (
    <>
      <PageHero
        title="Conference programme"
        subtitle="Two days of academic exchange, technical presentations and networking."
          backgroundImage={`${import.meta.env.BASE_URL}assets/images/program.webp`}
      />
      <section className="section">
        <div className="shell max-w-5xl">
          <Heading label="Proposed programme" title="4–5 May 2027" />
          <Note>
            The schedule is an illustrative adaptation of the previous
            conference programme, not a confirmed May 2027 timetable. Exact
            times, session leaders and presentation allocations will be
            announced by the organisers.
          </Note>
          <div
            role="group"
            aria-label="Choose conference day"
            className="mt-8 grid grid-cols-2 gap-3"
          >
            {["04 May · Day 1", "05 May · Day 2"].map((d, i) => (
              <button
                key={d}
                aria-pressed={day === i}
                className={
                  "flex items-center justify-center gap-3 rounded-lg border p-4 text-sm font-bold transition " +
                  (day === i ? "bg-navy text-white" : "hover:bg-cream")
                }
                onClick={() => setDay(i)}
              >
                <CalendarDays size={19} />
                {d}
              </button>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border">
            {program[day].map((p) => (
              <article
                className="grid gap-2 border-b border-slate-200 p-5 last:border-0 sm:grid-cols-[150px_1fr]"
                key={p.title}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-teal">
                  <Clock size={17} />
                  {p.time}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-xl bg-cream p-6">
            <h3 className="text-xl font-bold">Previous edition programme</h3>
            <p className="my-3 text-sm text-slate-600">
              View the October 2026 programme outline, keynote and paper
              presentation schedule for reference only.
            </p>
            <a
              href={asset("previous-programme.txt")}
              download
              className="btn-light"
            >
              <Download size={17} /> Download reference programme
            </a>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
