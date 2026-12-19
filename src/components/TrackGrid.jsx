import {
  BriefcaseBusiness,
  BookOpen,
  Scale,
  Cpu,
  Leaf,
  ArrowUpRight,
  GraduationCap,
  HeartPulse,
  Globe2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { tracks } from "../data/conference";
const icons = {
  briefcase: BriefcaseBusiness,
  book: BookOpen,
  scale: Scale,
  cpu: Cpu,
  leaf: Leaf,
  graduation: GraduationCap,
  health: HeartPulse,
  globe: Globe2,
};
export default function TrackGrid({ detailed = false }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {tracks.map((t) => {
        const Icon = icons[t.icon];
        return (
          <article className="panel group" key={t.title}>
            <div className="mb-6 flex items-center justify-between">
              <div className="rounded-lg bg-[#eaf4f3] p-3 text-teal group-hover:bg-teal group-hover:text-white transition">
                <Icon size={25} />
              </div>
              {!detailed && (
                <Link
                  to="/tracks"
                  aria-label={"Explore " + t.title}
                  className="text-teal"
                >
             
                </Link>
              )}
            </div>
            <h3 className="text-xl font-bold text-navy">{t.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
            {detailed && (
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-slate-600 marker:text-gold">
                {t.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
