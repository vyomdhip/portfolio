import { internshipsList } from "../data/portfolioData";

const CARD_SURFACE_CLASS =
  "bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 hover:scale-[1.01] transition-transform duration-300";

// ── Shared card meta header (duration + type/tenure badge) ──
function CardMeta({ intern }) {
  const badgeLabel = [intern.type || "Internship", intern.tenure]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
      <span className="font-mono text-xs text-white/60 uppercase tracking-wider">
        {intern.duration}
        {intern.location ? ` · ${intern.location}` : ""}
      </span>
      <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] uppercase tracking-widest font-bold">
        {badgeLabel}
      </span>
    </div>
  );
}

// ── Shared technology pill list ─────────────────────────────
function TechPills({ tech, className = "border-t border-white/10 pt-5" }) {
  if (!tech || tech.length === 0) return null;

  return (
    <div className={className}>
      <p className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">
        Technologies:
      </p>
      <div className="flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/75"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Wide showcase card (used when only 1 internship exists) ─
function FeaturedInternshipCard({ intern }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={100}
      className={`${CARD_SURFACE_CLASS} max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
    >
      {/* Left column — role, organization & stack */}
      <div className="lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-8 pb-6 lg:pb-0 border-b border-white/10 lg:border-b-0">
        <CardMeta intern={intern} />
        <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
          {intern.role}
        </h3>
        <p className="text-sm uppercase tracking-widest text-red-200 font-semibold mb-6">
          {intern.organization}
        </p>
        <TechPills tech={intern.tech} />
      </div>

      {/* Right column — key contributions & skills gained */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        {intern.highlights && intern.highlights.length > 0 && (
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">
              Key Contributions:
            </p>
            <ul className="space-y-2.5">
              {intern.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                >
                  <span className="text-red-300 mt-1 shrink-0">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {intern.skills && intern.skills.length > 0 && (
          <div className="border-t border-white/10 pt-5">
            <p className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">
              Skills Gained:
            </p>
            <div className="flex flex-wrap gap-2">
              {intern.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-black/25 border border-white/10 text-xs text-white/85 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Compact internship card (used in multi-card grids) ──────
function InternshipCard({ intern, index }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 150}
      className={CARD_SURFACE_CLASS}
    >
      <CardMeta intern={intern} />

      {/* Role */}
      <h3 className="text-2xl font-black text-white mb-1">{intern.role}</h3>

      {/* Organization */}
      <p className="text-sm uppercase tracking-widest text-red-200 font-semibold mb-5">
        {intern.organization}
      </p>

      {/* Skills gained */}
      <div className="mb-5">
        <p className="text-xs uppercase tracking-widest text-white/50 font-bold mb-2">
          Skills Gained:
        </p>
        <ul className="space-y-1">
          {intern.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-start gap-2 text-sm text-white/80"
            >
              <span className="text-red-300 mt-0.5">•</span>
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <TechPills tech={intern.tech} className="border-t border-white/10 pt-4" />
    </div>
  );
}

// ── Internships section ─────────────────────────────────────
// Red section showcasing work experience with torn-paper transition.
export default function Internships() {
  const isSingle = internshipsList.length === 1;
  const gridClass =
    internshipsList.length === 2
      ? "grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"
      : "grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8";

  return (
    <section className="bg-[#ff2a2a] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden">
      {/* ── Torn-paper top divider (dark → red) ── */}
      <div className="absolute top-0 left-0 w-full rotate-180 -translate-y-[1px] leading-none">
        <svg
          className="w-full h-12 md:h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="#0a0a0a"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      {/* ── Decorative star ── */}
      <svg
        className="absolute bottom-16 left-10 w-10 h-10 text-black opacity-20 animate-pulse"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <div className="max-w-6xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-black text-black uppercase">
            Work Experience
          </h2>
          <p className="text-red-100 mt-3 max-w-lg mx-auto">
            Hands-on industry experience that shaped my development skills.
          </p>
        </div>

        {/* ── Experience layout (wide showcase for 1 entry, adaptive grid for 2+) ── */}
        {isSingle ? (
          <FeaturedInternshipCard intern={internshipsList[0]} />
        ) : (
          <div className={gridClass}>
            {internshipsList.map((intern, index) => (
              <InternshipCard
                key={intern.organization}
                intern={intern}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
