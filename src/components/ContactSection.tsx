const INFO = [
  { icon: '📍', label: 'Address', value: '3515/B1C, Behind Hubballi Multi Speciality Hospital, Kalyan Nagar, Vidyanagar, Hubballi – 580031, Karnataka' },
  { icon: '📞', label: 'Phone', value: '+91 99162 86501', href: 'tel:+919916286501' },
  { icon: '✉️', label: 'Email', value: 'info@shriprajnaindustries.com', href: 'mailto:info@shriprajnaindustries.com' },
  { icon: '🏦', label: 'Bank', value: 'HDFC Bank, Vidyanagar, Hubballi' },
  { icon: '📋', label: 'GST Registration', value: null, badge: 'GSTIN Registered' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-[4%] overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(215 70% 8%) 0%, hsl(var(--background)) 100%)' }}>
      {/* Radar rings */}
      <div className="absolute right-[-120px] bottom-[-120px] w-[520px] h-[520px] pointer-events-none">
        {[0, 1.1, 2.2].map((d, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-[rgba(0,196,224,.1)] animate-radar"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <p className="flex items-center gap-2 text-orange text-[.7rem] tracking-[.25em] uppercase font-bold mb-3">
          <span className="w-5 h-[2px] bg-orange" /> Reach Us
        </p>
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] mb-14">
          Ready to Transform Your Operations?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact info */}
          <div className="space-y-7">
            {INFO.map(({ icon, label, value, href, badge }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="w-11 h-11 flex-shrink-0 rounded-full bg-[rgba(0,196,224,.1)] border border-[rgba(0,196,224,.2)] flex items-center justify-center text-[1.05rem]">
                  {icon}
                </div>
                <div>
                  <p className="text-[.67rem] text-orange font-bold uppercase tracking-[.18em] mb-1">{label}</p>
                  {badge ? (
                    <span className="inline-flex items-center gap-1.5 bg-[rgba(249,106,46,.1)] border border-[rgba(249,106,46,.3)] text-orange text-[.7rem] font-bold px-3 py-1 rounded-sm">
                      {badge}
                    </span>
                  ) : href ? (
                    <a href={href} className="text-cyan text-[.94rem] leading-[1.6] no-underline hover:underline">{value}</a>
                  ) : (
                    <p className="text-foreground text-[.94rem] leading-[1.6]">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA card */}
          <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-9 flex flex-col gap-5">
            <h3 className="font-heading font-extrabold text-[1.7rem] leading-[1.2]">
              Ready to transform your <span className="text-cyan">waste management</span> operations?
            </h3>
            <p className="text-muted-foreground font-light text-[.92rem] leading-[1.78]">
              Whether you're a municipality, urban local body, institution, or industrial facility — we have end-to-end solutions tailored to your scale. Talk to our team today.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+919916286501"
                className="inline-flex items-center gap-2 bg-orange text-white font-bold text-[.82rem] tracking-[.09em] uppercase px-7 py-3.5 rounded-sm no-underline transition-all duration-200 animate-pulse-glow hover:bg-[#e05820] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(249,106,46,.4)]"
              >
                📞 Call Now
              </a>
              <a
                href="mailto:info@shriprajnaindustries.com"
                className="inline-flex items-center gap-2 border-[1.5px] border-cyan text-cyan font-semibold text-[.82rem] tracking-[.09em] uppercase px-7 py-3.5 rounded-sm no-underline transition-all duration-200 hover:bg-cyan hover:text-[hsl(var(--navy))]"
              >
                ✉️ Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
