import { PageHero, Heading, Note } from "../components/Shared";
import EnquiryForm from "../components/EnquiryForm";
import { event } from "../data/conference";
export default function Registration({ paper = false }) {
  return (
    <>
      <PageHero
        title={paper ? "Paper submission enquiry" : "Registration"}
        subtitle={
          paper
            ? "Get in touch with the secretariat regarding your research contribution."
            : "Express your interest in attending the international conference."
        }
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/registration.png`}
      />
      <section className="section bg-cream">
        <div className="shell grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Heading
              label={paper ? "For authors" : "For delegates"}
              title={paper ? "Discuss your manuscript" : "Join us in Bangkok"}
            />
            <p className="mb-5 text-slate-600">
              {event.dates} · {event.venue}, {event.city}
            </p>
            <Note>
              {paper
                ? "The official submission portal, author guidelines and deadline are not yet available. This is an enquiry, not a manuscript upload."
                : "Registration fees, participation options and payment instructions are pending confirmation. This enquiry does not constitute a booking or payment."}
            </Note>
            <p className="mt-5 text-sm">
              Questions?{" "}
              <a
                className="font-bold text-teal underline"
                href={"mailto:" + event.email}
              >
                Contact the secretariat
              </a>
              .
            </p>
          </div>
          <EnquiryForm type={paper ? "paper" : "registration"} />
        </div>
      </section>
    </>
  );
}
