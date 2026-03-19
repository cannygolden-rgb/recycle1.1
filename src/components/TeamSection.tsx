const FOUNDERS = [
  {
    initials: 'SP',
    name: 'Shivanandagouda Patil',
    role: 'Co-Founder & Managing Director',
    bio: 'M.Tech Silver Medalist with 5+ years of impactful R&D at CIPD, KLE Technological University. Led the development of 15+ waste management products. Member, Board of Studies, KSRDPR University. District Technical Committee member, Dharwad District, Karnataka.',
    tags: ['M.Tech Silver Medalist', 'CIPD KLE TU', 'Dharwad DTC', '15+ Products'],
    gradient: 'from-orange to-[#f9a52e]',
    shadow: '0 8px 24px rgba(249,106,46,.3)',
  },
  {
    initials: 'SA',
    name: 'Shruti Annigeri',
    role: 'Co-Founder',
    bio: 'M.Sc. holder with deep scientific insight driving sustainability strategy across Shriprajna\'s operations. Leads strategic planning, business development, and environmental alignment — combining scientific innovation with practical, scalable waste management solutions.',
    tags: ['M.Sc. Sciences', 'Strategy & Ops', 'Environmental Science', 'Business Dev.'],
    gradient: 'from-cyan to-[#00e0ff]',
    shadow: '0 8px 24px rgba(0,196,224,.3)',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-[hsl(var(--navy-mid))] py-24 px-[4%]">
      <div className="max-w-7xl mx-auto">
        <p className="flex items-center gap-2 text-orange text-[.7rem] tracking-[.25em] uppercase font-bold mb-3">
          <span className="w-5 h-[2px] bg-orange" /> The Founders
        </p>
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] mb-3">
          Visionaries Behind the Mission
        </h2>
        <p className="text-muted-foreground font-light leading-[1.8] max-w-md mb-12">
          Meet the founders transforming waste management across India with science and innovation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FOUNDERS.map(({ initials, name, role, bio, tags, gradient, shadow }) => (
            <div
              key={name}
              className="relative bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-9 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,196,224,.14)]"
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${gradient}`} />

              {/* Avatar */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br ${gradient} font-display text-[1.8rem] text-white mb-5`}
                style={{ boxShadow: shadow }}
              >
                {initials}
              </div>

              <h3 className="font-heading font-extrabold text-[1.25rem] text-foreground mb-1">{name}</h3>
              <p className="text-[.72rem] text-cyan font-bold tracking-[.14em] uppercase mb-4">{role}</p>
              <p className="text-muted-foreground text-[.88rem] leading-[1.78] mb-5">{bio}</p>

              {/* Credential tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map(t => (
                  <span
                    key={t}
                    className="text-[.68rem] font-bold tracking-[.06em] uppercase px-2.5 py-1 rounded-sm text-cyan bg-[rgba(0,196,224,.1)] border border-[rgba(0,196,224,.25)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
