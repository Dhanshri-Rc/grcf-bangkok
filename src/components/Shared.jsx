// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { ArrowRight, ChevronRight, CalendarDays, MapPin } from "lucide-react";
// import { event } from "../data/conference";
// export function Reveal({ children, className = "", delay = 0 }) {
//   const reduced = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ duration: 0.55, delay: reduced ? 0 : delay }}
//     >
//       {children}
//     </motion.div>
//   );
// }
// export function Heading({ label, title, children, center = false }) {
//   return (
//     <div
//       className={
//         "mb-9 " + (center ? "mx-auto max-w-3xl text-center" : "max-w-3xl")
//       }
//     >
//       <p className={"eyebrow " + (center ? "justify-center" : "")}>{label}</p>
//       <h2 className="heading">{title}</h2>
//       {children && <p className="mt-4 text-slate-600">{children}</p>}
//     </div>
//   );
// }
// export function PageHero({ title, subtitle }) {
//   return (
//     <section className="page-photo text-white">
//       <div className="shell py-16 md:py-24">
//         <Reveal>
//           <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-white/75">
//             <Link to="/" className="hover:text-gold">
//               Home
//             </Link>
//             <ChevronRight size={13} />
//             <span className="text-gold">{title}</span>
//           </div>
//           <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
//             {title}
//           </h1>
//           <p className="mt-4 max-w-2xl text-white/80 md:text-lg">{subtitle}</p>
//           <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/85">
//             <span className="flex items-center gap-2">
//               <CalendarDays size={16} className="text-gold" />
//               {event.dates}
//             </span>
//             <span className="flex items-center gap-2">
//               <MapPin size={16} className="text-gold" />
//               {event.city}
//             </span>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }
// export function Note({ children }) {
//   return (
//     <div className="rounded-md border-l-4 border-gold bg-cream p-4 text-sm text-ink">
//       {children}
//     </div>
//   );
// }
// export function CTA() {
//   return (
//     <section className="bg-teal text-white">
//       <div className="shell flex flex-col items-start justify-between gap-7 py-12 md:flex-row md:items-center">
//         <div>
//           <h2 className="font-display text-3xl font-bold md:text-4xl">
//             Join the conversation in Bangkok.
//           </h2>
//           <p className="mt-2 text-white/80">
//             Explore global challenges through research and collaboration.
//           </p>
//         </div>
//         <Link to="/registration" className="btn-gold shrink-0">
//           Registration enquiry <ArrowRight size={17} />
//         </Link>
//       </div>
//     </section>
//   );
// }




import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { event } from "../data/conference";

export function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: reduced ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export function Heading({
  label,
  title,
  children,
  center = false,
}) {
  return (
    <div
      className={
        "mb-9 " +
        (center ? "mx-auto max-w-3xl text-center" : "max-w-3xl")
      }
    >
      <p className={"eyebrow " + (center ? "justify-center" : "")}>
        {label}
      </p>

      <h2 className="heading">{title}</h2>

      {children && (
        <p className="mt-3 text-slate-600">{children}</p>
      )}
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  backgroundImage = `${import.meta.env.BASE_URL}assets/images/bangkok.webp`,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">

      {/* Background Image */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Responsive Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-navy/75 md:bg-transparent md:bg-gradient-to-r md:from-navy/95 md:via-navy/55 md:to-transparent" />

      {/* Hero Content */}
      <div className="shell py-16 md:py-24 lg:py-32">
        <Reveal>

          {/* Breadcrumb */}
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/75">
            <Link
              to="/"
              className="transition-colors duration-300 hover:text-gold"
            >
              Home
            </Link>

            <ChevronRight size={13} />

            <span className="text-gold">{title}</span>
          </div>

          {/* Hero Title */}
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl md:text-5xl">
            {title}
          </h1>

          {/* Hero Description */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
            {subtitle}
          </p>

          {/* Conference Details */}
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/85">
            <span className="flex items-center gap-2">
              <CalendarDays size={16} className="text-gold" />
              {event.dates}
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" />
              {event.city}
            </span>
          </div>

        </Reveal>
      </div>
    </section>
  );
}

export function Note({ children }) {
  return (
    <div className="rounded-md border-l-4 border-gold bg-cream p-4 text-sm text-ink">
      {children}
    </div>
  );
}

export function CTA() {
  return (
    <section className="bg-teal text-white">
      <div className="shell flex flex-col items-start justify-between gap-7 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Join the conversation in Bangkok.
          </h2>

          <p className="mt-2 text-white/80">
            Explore global challenges through research and collaboration.
          </p>
        </div>

        <Link to="/registration" className="btn-gold shrink-0">
          Registration enquiry <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}