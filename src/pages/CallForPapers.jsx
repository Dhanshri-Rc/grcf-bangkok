import { Link } from "react-router-dom";
import { ArrowRight, FileText, CheckCircle2, Presentation } from "lucide-react";
import { PageHero, Heading, Note, CTA } from "../components/Shared";
import TrackGrid from "../components/TrackGrid";
export default function CallForPapers() {
  return (
    <>
      <PageHero
        title="Call for papers"
        subtitle="Share original, evidence-based research that advances knowledge and addresses contemporary challenges."
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/callforpaper.webp`}
      />
      <section className="section">
        <div className="shell">
          <Heading
            label="Research submission"
            title="Present your work in Bangkok"
          >
            Researchers and practitioners across business, management,
            humanities, law, science and technology are invited to express
            interest.
          </Heading>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                FileText,
                "Prepare your manuscript",
                "Clearly communicate the research question, methods, findings and contribution.",
              ],
              [
                CheckCircle2,
                "Follow ethical research practices",
                "Ensure originality, proper attribution and disclosure of relevant conflicts.",
              ],
              [
                Presentation,
                "Prepare to present",
                "The 2026 handbook specified 10-minute slots; final May requirements are pending.",
              ],
            ].map(([Icon, t, d]) => (
              <article className="panel" key={t}>
                <Icon size={30} className="mb-4 text-teal" />
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="mt-3 text-sm text-slate-600">{d}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Note>
              Submission deadline, template, review process, fees and final
              publication options for May 2027 have not been supplied. Contact
              the secretariat for official confirmation before submitting.
            </Note>
          </div>
          <Link to="/submission" className="btn-dark mt-6">
            Paper submission enquiry <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="shell">
          <Heading label="Scope" title="Suggested research areas" />
          <TrackGrid detailed />
        </div>
      </section>
      <section className="section">
        <div className="shell grid gap-9 md:grid-cols-2">
          <div>
            <Heading label="Publication" title="Publication opportunities" />
            <p className="text-slate-600">
              The previous handbook described proceedings or peer-reviewed
              journal publication options for accepted papers. Any journal route
              remains subject to independent review, revisions, academic
              quality, and applicable publication policies. Indexing and
              acceptance are not guaranteed.
            </p>
          </div>
          <div>
            <Heading
              label="Recognition"
              title="Research & presentation awards"
            />
            <p className="text-slate-600">
              The previous edition recognised outstanding papers and
              presentations by research scholars based on review and
              session-chair recommendations. May 2027 award criteria are not yet
              confirmed.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
