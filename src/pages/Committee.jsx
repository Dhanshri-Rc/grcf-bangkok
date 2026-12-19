import { useState } from "react";
import { Search } from "lucide-react";
import { committee, chairs, speakers } from "../data/conference";
import { PageHero, Heading, CTA, Note } from "../components/Shared";
function Person({ name, role, affiliation }) {
  return (
    <article className="panel">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 font-display text-lg font-bold text-teal">
        {name
          .replace(/^(Prof\. |Dr\. |Assoc\. |Asst\. |Amb\. )+/g, "")
          .split(" ")
          .slice(0, 2)
          .map((x) => x[0])
          .join("")}
      </div>
      <div className="mb-2 text-xs font-bold uppercase tracking-wide text-teal">
        {role}
      </div>
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="mt-2 text-sm text-slate-600">{affiliation}</p>
    </article>
  );
}
export default function Committee() {
  const [q, setQ] = useState("");
  const filter = (rows) =>
    rows.filter((r) => r.join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero
       title={"Committee &\nSpeakers"}
        subtitle="Academic leadership and expertise across institutions and disciplines."
          backgroundImage={`${import.meta.env.BASE_URL}assets/images/committee.png`}
      />
      <section className="section">
        <div className="shell">
          <Note>
            These individuals and roles are recorded in the October 2026
            handbook. May 2027 committee appointments and speaker attendance
            remain subject to confirmation.
          </Note>
          <div className="relative my-8 max-w-lg">
            <Search
              className="absolute left-4 top-3.5 text-slate-500"
              size={18}
            />
            <input
              aria-label="Search committee and speakers"
              placeholder="Search by name or institution"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="field pl-11"
            />
          </div>
          <Heading label="Previous edition" title="Conference leadership" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filter(committee).map(([name, role, affiliation]) => (
              <Person key={name} {...{ name, role, affiliation }} />
            ))}
          </div>
          <div className="mt-12">
            <Heading
              label="Technical sessions"
              title="Chairs & resource persons"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filter(chairs).map(([name, affiliation]) => (
                <Person
                  key={name}
                  name={name}
                  affiliation={affiliation}
                  role="Technical session"
                />
              ))}
            </div>
          </div>
          <div className="mt-12">
            <Heading
              label="Invited voices"
              title="Speakers & distinguished guests"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filter(speakers).map(([name, affiliation, role]) => (
                <Person key={name} {...{ name, affiliation, role }} />
              ))}
            </div>
          </div>
          {!filter(committee).length &&
            !filter(chairs).length &&
            !filter(speakers).length && (
              <p className="mt-4">No matching names. Try another search.</p>
            )}
        </div>
      </section>
      <CTA />
    </>
  );
}
