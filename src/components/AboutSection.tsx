import { useEffect, useRef } from 'react';

const VALUES = [
  { icon: '🎯', title: 'Vision', desc: 'To be a leading force in revolutionizing waste management with innovative, sustainable, and scalable solutions across India.' },
  { icon: '🔧', title: 'Design & Development', desc: 'R&D team building reliable, efficient products — from conceptualization to prototype using cutting-edge engineering principles.' },
  { icon: '♻️', title: 'Circular Economy', desc: 'Promoting eco-friendly practices and maximizing resource recovery to minimize environmental impact at scale.' },
  { icon: '🤝', title: 'End-to-End Service', desc: 'From tendering and project execution to after-sales maintenance and operational training for every client.' },
];

const STATS = [
  { num: '24+', label: 'Products in Catalogue' },
  { num: '5+', label: 'Years of R&D' },
  { num: '3', label: 'Industry Partners' },
  { num: '15+', label: 'Products Co-Developed' },
];

function useReveal(ref: React.RefObject<HTMLElement>, threshold = 0.1) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('on'); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
}

export default function AboutSection() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  useReveal(leftRef as React.RefObject<HTMLElement>);
  useReveal(rightRef as React.RefObject<HTMLElement>);

  return (
    <>
      {/* About */}
      <section
        id="about"
        className="bg-[hsl(var(--navy-mid))] pt-28 pb-20 px-[4%]"
        style={{ clipPath: 'polygon(0 0, 100% 30px, 100% 100%, 0 100%)' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left: story */}
          <div
            ref={leftRef}
            className="reveal"
          >
            <p className="flex items-center gap-2 text-orange text-[.7rem] tracking-[.25em] uppercase font-bold mb-3">
              <span className="w-5 h-[2px] bg-orange" /> Our Purpose
            </p>
            <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.01em] mb-6">
              Built to Create Cleaner,<br />Healthier Communities
            </h2>
            <div className="space-y-4">
              <p className="text-foreground text-[1.05rem] leading-[1.8]">Shriprajna Industries is a dynamic startup dedicated to delivering sustainable, scalable waste management solutions — integrating smart technology, circular economy principles, and ground-level impact across India.</p>
              <p className="text-muted-foreground font-light leading-[1.85] text-[.96rem]">We design, manufacture, supply, and maintain advanced waste management equipment while participating in public and private tenders and large-scale infrastructure projects.</p>
              <p className="text-muted-foreground font-light leading-[1.85] text-[.96rem]">From Hubballi, Karnataka, we're building the infrastructure that powers cleaner cities — one machine at a time.</p>
            </div>
          </div>

          {/* Right: value cards */}
          <div ref={rightRef} className="reveal flex flex-col gap-4">
            {VALUES.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] border-l-[3px] border-l-cyan rounded-md px-6 py-5 transition-all duration-300 hover:border-l-orange hover:translate-x-1"
              >
                <h4 className="text-cyan text-[.88rem] font-bold tracking-[.08em] uppercase mb-1.5">
                  {icon} {title}
                </h4>
                <p className="text-muted-foreground text-[.88rem] leading-[1.65]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <div className="bg-[hsl(215_70%_8%)] px-[4%] py-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {STATS.map(({ num, label }) => (
          <div key={label} className="text-center bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg py-8 px-4">
            <div className="font-display text-[3.5rem] text-cyan leading-none">{num}</div>
            <div className="text-[.72rem] text-muted-foreground uppercase tracking-[.14em] mt-1.5">{label}</div>
          </div>
        ))}
      </div>
    </>
  );
}
