import { MapPin, CalendarDays, ExternalLink, Globe2 } from "lucide-react";
import { event, asset } from "../data/conference";
import { PageHero, Heading, CTA, Note } from "../components/Shared";
export default function Venue() {
  return (
    <>
      <PageHero
        title="Venue & destination"
        subtitle="Experience Bangkok, a meeting point for culture, hospitality and international knowledge exchange."
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/venue.webp`}
      />
      <section className="section">
        <div className="shell grid gap-9 lg:grid-cols-2">
          <div>
            <Heading label="Conference venue" title={event.venue} />
            <p className="mb-3 text-slate-600">
              The May conference is planned for this venue in Bangkok, Thailand.
              Please confirm the meeting room and accommodation arrangements
              with the secretariat before making travel plans.
            </p>
            <div className="mb-3 flex items-center gap-3">
              <MapPin className="text-teal" />
              {event.city}
            </div>
            <div className="mb-6 flex items-center gap-3">
              <CalendarDays className="text-teal" />
              {event.dates}
            </div>
            <a
              href={event.map}
              target="_blank"
              rel="noreferrer"
              className="btn-dark"
            >
              Open in Google Maps <ExternalLink size={16} />
            </a>
          </div>
       <div className="group relative min-h-[280px] overflow-hidden rounded-2xl shadow-soft sm:min-h-[350px] lg:min-h-[400px]">
  <img
    src={asset("images/Ambassador Hotel Bangkok at twilight.webp")}
    alt="Ambassador Hotel Bangkok exterior"
    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
  />

  {/* Bottom Gradient */}
  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/90 to-transparent" />

  {/* Venue Name */}
  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
    {/* <h3 className="text-lg font-semibold text-white sm:text-xl">
      {event.venue}
    </h3> */}

    <p className="mt-1 flex items-center gap-2 text-sm text-white/80">
      <MapPin size={16} className="text-gold" />
      {event.city}
    </p>
  </div>
</div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="shell">
          <Heading
            label="Discover Bangkok"
            title="Explore Thailand’s vibrant capital"
          >
            Explore the culture and heritage of Bangkok before or after the
            conference.
          </Heading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Wat Arun", "The Temple of Dawn on the Chao Phraya River."],
              [
                "Grand Palace & Wat Pho",
                "Historic royal architecture and the renowned reclining Buddha.",
              ],
              [
                "Chinatown (Yaowarat)",
                "Vibrant cuisine, markets and Thai-Chinese heritage.",
              ],
              [
                "Chatuchak Weekend Market",
                "A wide variety of crafts, clothing and local food.",
              ],
              ["Jim Thompson House", "Thai silk and traditional architecture."],
              [
                "Lumpini Park & river cruises",
                "Urban green space and views of the riverside cityscape.",
              ],
            ].map(([t, d]) => (
              <article className="panel" key={t}>
                <Globe2 className="mb-4 text-teal" />
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-slate-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
