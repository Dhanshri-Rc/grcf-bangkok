import { PageHero, Heading, Note, CTA } from "../components/Shared";
import { OrganizerGrid, AcademicGrid } from "../components/PartnerGrid";
export default function Partners() {
  return (
    <>
   <PageHero
  title="Academic partners"
  subtitle="An international network of universities, professional bodies and research organisations."
  backgroundImage={`${import.meta.env.BASE_URL}assets/images/partners.webp`}
/>
      <section className="section">
        <div className="shell">
          <Note>
            Institutions and original logos are reproduced from the October 2026
            handbook as previous-edition references. May 2027 partnerships are
            not confirmed.
          </Note>
          <div className="mt-9">
            <Heading
              label="Organising institutions"
              title="Collaborating institutions"
            />
            <OrganizerGrid />
          </div>
          <div className="mt-16">
            <Heading
              label="Academic network"
              title="Our previous academic partners"
            >
              All academic partner emblems shown in the source handbook are
              included below.
            </Heading>
            <AcademicGrid />
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
