import { Mail, Phone, MapPin, Globe2 } from "lucide-react";
import { event, faq } from "../data/conference";
import { PageHero, Heading } from "../components/Shared";
import EnquiryForm from "../components/EnquiryForm";
export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact us"
        subtitle="Connect with the conference secretariat for registration, submissions and venue enquiries."
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/contact.png`}
      />
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-6">
            <Heading
              label="Conference secretariat"
              title="We’re here to help"
            />
            <div>
              <h3 className="font-bold">Global Research Conference Forum</h3>
              <p className="mt-1 text-sm text-slate-600">
                Infinite Global Research Conference Private Limited
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm">
                <MapPin size={18} className="shrink-0 text-teal" />
                Plot No. RL-32, Shrifal Building, G Block, Sambhaji Nagar,
                Chinchwad MIDC, Pune 411019, India.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <a
                className="flex items-center gap-2 break-all hover:text-teal"
                href={"mailto:" + event.email}
              >
                <Mail size={18} className="shrink-0 text-teal" />
                {event.email}
              </a>
              <a
                className="flex items-center gap-2 break-all hover:text-teal"
                href={"mailto:" + event.alternateEmail}
              >
                <Mail size={18} className="shrink-0 text-teal" />
                {event.alternateEmail}
              </a>
              <a
                className="flex items-center gap-2 hover:text-teal"
                href="tel:+919545553130"
              >
                <Phone size={18} className="text-teal" />
                {event.phone}
              </a>
              <a
                className="flex items-center gap-2 hover:text-teal"
                href="tel:+919423573130"
              >
                <Phone size={18} className="text-teal" />
                {event.secondPhone}
              </a>
              <a
                className="flex items-center gap-2 text-teal"
                href={event.website}
                target="_blank"
                rel="noreferrer"
              >
                <Globe2 size={18} />
                www.globalresearchconference.com
              </a>
              <a
                className="btn-light mt-3"
                href="https://wa.me/919545553130"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp secretariat
              </a>
            </div>
          </div>
          <EnquiryForm type="contact" />
        </div>
      </section>
      <section className="section bg-cream">
        <div className="shell max-w-4xl">
          <Heading label="FAQ" title="Frequently asked questions" />
          <div className="space-y-3">
            {faq.map(([q, a]) => (
              <details
                key={q}
                className="group rounded-lg border bg-white px-5 py-4"
              >
                <summary className="cursor-pointer font-semibold text-navy">
                  {q}
                </summary>
                <p className="mt-3 text-sm text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
