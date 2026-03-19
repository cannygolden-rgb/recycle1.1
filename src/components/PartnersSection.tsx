const PARTNERS = [
  {
    icon: '⚙️',
    name: 'Hydromech Technology India Pvt. Ltd.',
    location: 'Indore, Madhya Pradesh',
    desc: 'Hydraulic systems, automation, advanced machinery, and joint R&D partnerships driving innovation in waste management equipment.',
    accent: '#00C4E0',
  },
  {
    icon: '🔆',
    name: 'Beam Laser India Pvt. Ltd.',
    location: 'Dharwad, Karnataka',
    desc: 'Precision laser cutting, advanced fabrication, and rigorous quality assurance for industrial-grade waste management products.',
    accent: '#F96A2E',
  },
  {
    icon: '🏛️',
    name: 'KLE Technological University — CIPD',
    location: 'Hubballi, Karnataka',
    desc: 'Premier innovation hub where 15+ products were co-developed with our founding team across 5+ years of applied research.',
    accent: '#00C4E0',
  },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="bg-[hsl(215_70%_8%)] py-24 px-[4%]">
      <div className="max-w-7xl mx-auto">
        <p className="flex items-center gap-2 text-orange text-[.7rem] tracking-[.25em] uppercase font-bold mb-3">
          <span className="w-5 h-[2px] bg-orange" /> Our Ecosystem
        </p>
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] mb-3">
          Trusted Industry Partners
        </h2>
        <p className="text-muted-foreground font-light leading-[1.8] max-w-lg mb-12">
          Collaborating with leading institutions to bring world-class waste management solutions across India.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARTNERS.map(({ icon, name, location, desc, accent }) => (
            <div
              key={name}
              className="relative bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg p-8 overflow-hidden transition-all duration-300 group hover:-translate-y-1"
              style={{ boxShadow: 'none' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${accent}20`; (e.currentTarget as HTMLDivElement).style.borderColor = accent; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.borderColor = ''; }}
            >
              {/* Top shimmer line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to right, transparent, ${accent}, transparent)` }}
              />

              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-[1.4rem] mb-5 border"
                style={{ background: `${accent}15`, borderColor: `${accent}40` }}
              >
                {icon}
              </div>

              <h3 className="font-heading font-bold text-[1rem] text-foreground mb-1">{name}</h3>
              <p className="text-[.7rem] font-bold tracking-[.12em] uppercase font-body mb-4" style={{ color: accent }}>
                {location}
              </p>
              <p className="text-muted-foreground text-[.87rem] leading-[1.68]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
