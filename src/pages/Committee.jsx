import { committee, chairs, speakers } from "../data/conference";
import { PageHero, Reveal, CTA, Note } from "../components/Shared";

/* ================= PERSON CARD ================= */

function Person({ name, role, affiliation }) {
  return (
    <article className="group relative flex h-full min-h-[165px] flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white px-5 py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg">

      {/* Top Accent */}

      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-navy via-teal to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Member Name */}

      <h3 className="break-words text-base font-bold leading-snug text-navy transition-colors duration-300 group-hover:text-teal sm:text-lg">
        {name}
      </h3>

      {/* Designation */}

      {role && (
        <p className="mt-2 break-words text-sm font-semibold leading-relaxed text-teal">
          {role}
        </p>
      )}

      {/* Divider */}

      <span className="my-3 h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />

      {/* Institution */}

      <p className="break-words text-sm leading-relaxed text-slate-600">
        {affiliation}
      </p>
    </article>
  );
}

/* ================= COMMITTEE SECTION ================= */

function CommitteeSection({
  title,
  description,
  members,
  alternate = false,
  featured = false,
}) {
  if (!members.length) return null;

  return (
    <section
      className={`py-9 md:py-11 ${
        alternate ? "bg-cream" : "bg-white"
      }`}
    >
      <div className="shell">

        {/* Section Heading */}

        <Reveal>
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 shrink-0 bg-gold" />

              <h2 className="font-display text-2xl font-bold leading-tight text-navy md:text-3xl">
                {title}
              </h2>
            </div>

            {description && (
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            )}
          </div>
        </Reveal>

        {/* Committee Members Grid */}

        <div
          className={`grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:gap-5 ${
            featured
              ? "lg:grid-cols-3"
              : "lg:grid-cols-3 xl:grid-cols-4"
          }`}
        >
          {members.map((person, index) => (
            <Reveal
              key={`${person.name}-${person.role}-${index}`}
              delay={(index % 4) * 0.06}
              className="h-full"
            >
              <Person
                name={person.name}
                role={person.role}
                affiliation={person.affiliation}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= MAIN COMMITTEE PAGE ================= */

export default function Committee() {

  /* Format Committee Data */

  const committeeMembers = committee.map(
    ([name, role, affiliation]) => ({
      name,
      role,
      affiliation,
    })
  );

  /* Conference Patrons */

  const patrons = committeeMembers.filter((person) =>
    /patron/i.test(person.role)
  );

  /* Conference Chair and Directors */

  const leadership = committeeMembers.filter(
    (person) =>
      !/patron/i.test(person.role) &&
      /chair|director/i.test(person.role)
  );

  /* Remaining Committee Members */

  const organizingCommittee = committeeMembers.filter(
    (person) =>
      !patrons.includes(person) &&
      !leadership.includes(person)
  );

  /* Technical Session Chairs */

  const sessionChairs = chairs.map(
    ([name, affiliation]) => ({
      name,
      affiliation,
      role: "Technical session",
    })
  );

  /* Format Speaker Data */

  const allSpeakers = speakers.map(
    ([name, affiliation, role]) => ({
      name,
      affiliation,
      role,
    })
  );

  /* Distinguished Guests */

  const distinguishedGuests = allSpeakers.filter((person) =>
    /chief guest|guest of honour|guest of honor|presidential address/i.test(
      person.role
    )
  );

  /* Keynote Speakers */

  const keynoteSpeakers = allSpeakers.filter((person) =>
    /keynote/i.test(person.role)
  );

  /* Remaining Invited Speakers */

  const invitedSpeakers = allSpeakers.filter(
    (person) =>
      !distinguishedGuests.includes(person) &&
      !keynoteSpeakers.includes(person)
  );

  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <PageHero
        title="Committee & Speakers"
        subtitle="Academic leadership and expertise across institutions and disciplines."
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/committee.webp`}
      />

      {/* ================= IMPORTANT NOTE ================= */}

      <section className="bg-white pb-2 pt-8 md:pt-10">
        <div className="shell">
          <Reveal>
            <Note>
              These individuals and roles are recorded in the October 2026
              handbook. May 2027 committee appointments and speaker
              attendance remain subject to confirmation.
            </Note>
          </Reveal>
        </div>
      </section>

      {/* ================= CONFERENCE PATRONS ================= */}

      <CommitteeSection
        title="Conference Patrons"
        description="Providing guidance and support for the academic vision of the conference."
        members={patrons}
        featured
      />

    

      {/* ================= ORGANIZING COMMITTEE ================= */}

      <CommitteeSection
        title="Organizing Committee"
        description="Supporting the planning, coordination and smooth conduct of the conference."
        members={organizingCommittee}
      />

      {/* ================= TECHNICAL SESSION CHAIRS ================= */}

      <CommitteeSection
        title="Chairs & Resource Persons"
        description="Academic experts contributing to technical sessions, research discussions and interdisciplinary knowledge exchange."
        members={sessionChairs}
        alternate
      />

      {/* ================= DISTINGUISHED GUESTS ================= */}

      <CommitteeSection
        title="Distinguished Guests"
        description="Recognizing distinguished professionals and academic leaders from institutions across the globe."
        members={distinguishedGuests}
      />

      {/* ================= KEYNOTE SPEAKERS ================= */}

      <CommitteeSection
        title="Keynote Speakers"
        description="Expert perspectives on emerging global challenges, research and innovation."
        members={keynoteSpeakers}
        featured
        alternate
      />

      {/* ================= INVITED SPEAKERS ================= */}

      <CommitteeSection
        title="Invited Speakers"
        description="Researchers, academicians and industry professionals contributing their knowledge and expertise."
        members={invitedSpeakers}
      />

      {/* ================= CALL TO ACTION ================= */}

      <CTA />
    </>
  );
}