import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Menu,
  X,
  MapPin,
  CalendarDays,
  Mail,
  Phone,
  ChevronRight,
} from "lucide-react";
import { event, logo, asset } from "../data/conference";
const nav = [

  ["/about", "About"],
  ["/partners", "Partners"],
  ["/tracks", "Tracks"],
  ["/committee", "Committee"],
  ["/programme", "Programme"],
  ["/call-for-papers", "Call for Papers"],
  ["/venue", "Venue"],
  ["/contact", "Contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      <div className="bg-navy text-white">
      
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="shell flex min-h-[80px] items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img
              src={asset("images/SIARE research and education crest.png")}
              alt="SIARE logo"
              className="h-12 w-16 object-contain"
            />
            <span className="border-l border-slate-200 pl-3 text-[13px] font-black leading-tight text-navy">
              SIARE BANGKOK
              <span className="block text-xs font-semibold tracking-[.12em] text-teal">
                2027 CONFERENCE
              </span>
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 xl:flex"
          >
            {nav.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  "whitespace-nowrap text-[13px] font-semibold transition hover:text-teal " +
                  (isActive
                    ? "text-teal underline decoration-gold decoration-2 underline-offset-8 "
                    : "text-navy")
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/registration"
              className="btn-dark hidden px-4 lg:inline-flex"
            >
              Register <ArrowRight size={16} />
            </Link>
            <button
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="rounded-md border p-2 xl:hidden"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            aria-label="Mobile navigation"
            className="shell grid max-h-[75vh] gap-1 overflow-auto border-t py-4 xl:hidden"
          >
            {nav.map(([to, label]) => (
              <NavLink
                end={to === "/"}
                key={to}
                to={to}
                className={({ isActive }) =>
                  "rounded-md p-3 text-sm font-semibold " +
                  (isActive ? "bg-cream text-teal" : "hover:bg-cream")
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to="/registration" className="btn-dark mt-2">
              Register
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">

      {/* Top Accent Border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Main Footer */}
      <div className="shell py-12 sm:py-10 lg:py-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.1fr] lg:gap-12">

          {/* Conference Information */}
          <div className="min-w-0">

            {/* Logo and Conference Name */}
            <Link
              to="/"
              className="group inline-flex items-center gap-4"
            >
            
                <img
                  src={asset("images/SIARE research and education crest.png")}
                  alt="SIARE Logo"
                  className="h-[72px] w-[72px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
            

              <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-semibold leading-snug tracking-tight text-white">
  Society of Integrated Academic
  <span className="block -mt-1 text-gold">
    Research and Education
  </span>
</h2>
              </div>
            </Link>

            {/* Description */}
            <p className=" max-w-sm text-sm leading-[1.6] text-slate-300">
              International Conference on Global Business and Emerging
              Challenges in Management, Humanities, Law, Science & Technology.
            </p>

            {/* Conference Date and Location */}
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-3 text-sm">
                <CalendarDays
                  size={17}
                  className="shrink-0 text-gold"
                />
                <span>{event.dates}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <MapPin
                  size={17}
                  className="shrink-0 text-gold"
                />
                <span>{event.city}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-white">
              Explore Conference
            </h3>

            <div className="mb-3 mt-3 h-[2px] w-10 bg-gold" />

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-4 gap-y-3"
            >
              {nav.slice(1).map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="group flex items-center gap-2 text-sm transition-colors duration-300 hover:text-gold"
                >
                  <ChevronRight
                    size={14}
                    className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
                  />

                  <span>{label}</span>
                </Link>
              ))}

              <Link
                to="/registration"
                className="group flex items-center gap-2 text-sm transition-colors duration-300 hover:text-gold"
              >
                <ChevronRight
                  size={14}
                  className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1"
                />
                Registration
              </Link>
            </nav>
          </div>

          {/* Contact Information */}
          <div className="min-w-0 md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold text-white">
              Conference Secretariat
            </h3>

            <div className="mb-3 mt-3 h-[2px] w-10 bg-gold" />

            <div className="space-y-3">

              {/* Email */}
              <a
                href={`mailto:${event.email}`}
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gold transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                  <Mail size={18} />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs text-slate-400">
                    Email Address
                  </p>

                  <p className="break-words text-sm transition-colors duration-300 group-hover:text-gold">
                    {event.email}
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+917387355544"
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gold transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                  <Phone size={18} />
                </div>

                <div>
                  <p className="mb-1 text-xs text-slate-400">
                    Phone Number
                  </p>

                  <p className="text-sm transition-colors duration-300 group-hover:text-gold">
                    {event.phone}
                  </p>
                </div>
              </a>

              {/* Venue */}
              <a
                href={event.map}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gold transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                  <MapPin size={18} />
                </div>

                <div>
                  <p className="mb-1 text-xs text-slate-400">
                    Conference Venue
                  </p>

                  <p className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-gold">
                    {event.venue}
                  </p>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 bg-black/15">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-center text-xs leading-relaxed text-slate-400 md:flex-row md:text-left">

          <p>
            © {event.year}{" "}
            <span className="font-medium text-slate-200">
             Researcher Connect. SIARE.
            </span>
          </p>

          <p>
            <span className="text-gold">May 2027 Edition</span>
            {" · "}
            Details subject to organiser confirmation.
          </p>

        </div>
      </div>
    </footer>
  );
}
export function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      (nav.find(([to]) => to === pathname)?.[1] || "Registration") +
      " | SIARE Bangkok 2027";
  }, [pathname]);
  return null;
}
