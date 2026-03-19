import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';

interface Particle { x: number; y: number; r: number; s: number; o: number; }

function useCounter(target: number, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let cur = 0;
    const step = target / 50;
    const id = setInterval(() => {
      cur = Math.min(cur + step, target);
      setValue(Math.floor(cur));
      if (cur >= target) { setValue(target); clearInterval(id); }
    }, 28);
    return () => clearInterval(id);
  }, [target, start]);
  return value;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [countStart, setCountStart] = useState(false);
  const products = useCounter(24, countStart);
  const years = useCounter(5, countStart);
  const partners = useCounter(3, countStart);
  const lenis = useLenis();

  useEffect(() => {
    const timer = setTimeout(() => setCountStart(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;
    const dots: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 65; i++) {
      dots.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.6 + 0.4, s: Math.random() * 0.4 + 0.2, o: Math.random() * 0.5 + 0.15 });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,196,224,${d.o})`;
        ctx.fill();
        d.y -= d.s;
        if (d.y < -10) { d.y = canvas.height + 10; d.x = Math.random() * canvas.width; }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -80, duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'hsl(215 70% 8%)' }}
    >
      {/* Left accent stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-orange to-cyan" />

      {/* Rotating conic glow */}
      <div
        className="absolute -right-20 -top-20 w-[560px] h-[560px] rounded-full pointer-events-none animate-rotate-conic"
        style={{ background: 'conic-gradient(from 200deg at 65% 35%, transparent 30%, rgba(0,196,224,.09) 50%, transparent 70%)' }}
      />
      <div
        className="absolute left-[30%] -bottom-44 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,106,46,.07) 0%, transparent 70%)' }}
      />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-[2] px-[4%] pt-36 pb-24 max-w-3xl">
        {/* Eyebrow */}
        <p className="flex items-center gap-3 text-cyan text-[.72rem] tracking-[.25em] uppercase font-medium mb-5 opacity-0 animate-[fadeup_.8s_.15s_forwards]">
          <span className="w-7 h-[2px] bg-cyan" />
          Hubballi, Karnataka &nbsp;·&nbsp; Est. 2024
        </p>

        {/* Headline */}
        <h1 className="font-display leading-[.9] text-[clamp(3.8rem,9vw,7rem)] tracking-[.02em] opacity-0 animate-[fadeup_.9s_.35s_forwards]">
          Innovating
          <em className="not-italic text-cyan block">Waste Management</em>
          <span className="text-orange">For India</span>
        </h1>

        {/* Sub */}
        <p className="text-muted-foreground font-light text-[1.05rem] leading-[1.78] max-w-[530px] mt-7 mb-10 opacity-0 animate-[fadeup_.9s_.55s_forwards]">
          End-to-end solid and municipal waste management equipment — from shredding and composting to collection vehicles, sanitation systems, and beyond.
        </p>

        {/* CTAs */}
        <div className="flex gap-5 flex-wrap opacity-0 animate-[fadeup_.9s_.75s_forwards]">
          <a
            href="#products"
            onClick={(e) => handleScrollTo(e, '#products')}
            className="inline-flex items-center bg-orange text-white font-bold text-[.85rem] tracking-[.1em] uppercase px-9 py-4 rounded-sm no-underline transition-all duration-200 animate-pulse-glow hover:bg-[#e05820] hover:-translate-y-[3px] hover:shadow-[0_12px_30px_rgba(249,106,46,.4)]"
          >
            Explore Products
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="inline-flex items-center border-[1.5px] border-cyan text-cyan font-semibold text-[.85rem] tracking-[.1em] uppercase px-9 py-4 rounded-sm no-underline transition-all duration-200 hover:bg-cyan hover:text-[hsl(var(--navy))] hover:-translate-y-[2px]"
          >
            Contact Us
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-6 mt-10 opacity-0 animate-[fadeup_.9s_.95s_forwards]">
          {['Swachh Bharat Aligned', 'ULB & Municipal Ready', 'Pan-India Supply'].map(b => (
            <span key={b} className="flex items-center gap-2 text-[.73rem] text-muted-foreground font-medium tracking-[.06em] uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan flex-shrink-0" />
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="absolute right-[4%] bottom-14 z-[2] flex gap-12">
        {[
          { num: products, label: 'Products', suffix: '+' },
          { num: years, label: 'Yrs Exp.', suffix: '+' },
          { num: partners, label: 'Partners', suffix: '' },
        ].map(({ num, label, suffix }) => (
          <div key={label} className="text-center">
            <div className="font-display text-[3.2rem] text-cyan leading-none">
              {num}{suffix}
            </div>
            <div className="text-[.65rem] text-muted-foreground uppercase tracking-[.14em] mt-1">{label}</div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeup { to { opacity: 1; transform: translateY(0); } }
        .animate-\\[fadeup_\\.8s_\\.15s_forwards\\] { transform: translateY(20px); }
        .animate-\\[fadeup_\\.9s_\\.35s_forwards\\] { transform: translateY(40px); }
        .animate-\\[fadeup_\\.9s_\\.55s_forwards\\] { transform: translateY(30px); }
        .animate-\\[fadeup_\\.9s_\\.75s_forwards\\] { transform: translateY(20px); }
        .animate-\\[fadeup_\\.9s_\\.95s_forwards\\] { transform: translateY(20px); }
      `}</style>
    </section>
  );
}
