import { logo, organizers, partners } from "../data/conference";
export function OrganizerGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {organizers.map((p) => (
        <div
          key={p.name}
          className="group flex min-h-40 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:shadow-soft"
        >
          <img
            src={logo(p.logo)}
            alt={p.name}
            className="mb-3 h-20 w-full object-contain transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <h3 className="text-xs font-bold text-navy">{p.name}</h3>
          <p className="mt-1 text-[11px] leading-tight text-slate-500">
            {p.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
export function AcademicGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {partners.map(([id, name]) => (
        <div
          key={id}
          className="group flex min-h-36 flex-col items-center justify-center rounded-xl border border-slate-200 p-4 text-center transition hover:-translate-y-1 hover:shadow-soft"
        >
          <img
            src={logo(id)}
            alt={name}
            loading="lazy"
            className="h-20 w-full object-contain transition group-hover:scale-105"
          />
          <p className="mt-3 text-xs font-medium">{name}</p>
        </div>
      ))}
    </div>
  );
}
