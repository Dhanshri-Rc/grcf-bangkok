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
              src={asset("logos/grcf-crest.png")}
              alt="GRCF logo"
              className="h-12 w-16 object-contain"
            />
            <span className="border-l border-slate-200 pl-3 text-[13px] font-black leading-tight text-navy">
              GRCF BANGKOK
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
    <footer className="bg-navy text-slate-300">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={asset("logos/grcf-crest.png")}
              alt="GRCF"
              className="h-16 w-24 rounded bg-white object-contain"
            />
            <div className="font-bold text-white">
              Global Research
              <br />
              Conference Forum
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm">
            International Conference on Global Business and Emerging Challenges
            in Management, Humanities, Law, Science & Technology.
          </p>
          <p className="mt-4 text-sm text-gold">
            {event.dates} · {event.city}
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Explore the conference
          </h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {nav.slice(1).map(([to, label]) => (
              <Link className="hover:text-gold" key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link to="/registration" className="hover:text-gold">
              Registration
            </Link>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-white">Conference secretariat</h3>
          <a
            className="flex gap-2 break-all hover:text-gold"
            href={"mailto:" + event.email}
          >
            <Mail className="shrink-0" size={17} />
            {event.email}
          </a>
          <a className="flex gap-2 hover:text-gold" href="tel:+919545553130">
            <Phone size={17} />
            {event.phone}
          </a>
          <a
            className="flex gap-2 hover:text-gold"
            href={event.map}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={17} />
            {event.venue}
          </a>
        
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-wrap justify-between gap-2 py-5 text-xs">
          <span>© {event.year} Global Research Conference Forum.</span>
          <span>
            May 2027 edition · Details subject to organiser confirmation.
          </span>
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
      " | GRCF Bangkok 2027";
  }, [pathname]);
  return null;
}
