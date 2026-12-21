import { PageHero, Heading, CTA, Note } from "../components/Shared";
import TrackGrid from "../components/TrackGrid";
export default function Tracks() {
  return (
    <>
      <PageHero
        title="Conference tracks"
        subtitle="Multidisciplinary research responding to global business and societal challenges."
          backgroundImage={`${import.meta.env.BASE_URL}assets/images/tracks.webp`}
      />
      <section className="section">
        <div className="shell">
          <Heading label="Research themes" title="Areas of interest">
            Contributions may address these suggested topics, derived from the
            conference handbook.
          </Heading>
          <TrackGrid detailed />
          <div className="mt-8">
            <Note>
              The 2026 paper presentation programme featured two parallel
              tracks: Law, Justice, Rights & Digital Governance, and
              Environment, Management, Governance & Social Development. May 2027
              track allocation is subject to confirmation.
            </Note>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
