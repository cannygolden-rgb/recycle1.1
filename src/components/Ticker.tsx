interface TickerProps {
  items: string[];
  reverse?: boolean;
}

export default function Ticker({ items, reverse = false }: TickerProps) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden bg-[hsl(var(--navy-mid))] border-y border-[hsl(var(--border))] py-3.5 relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-r from-[hsl(var(--navy-mid))] to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none bg-gradient-to-l from-[hsl(var(--navy-mid))] to-transparent" />

      <div className={`flex whitespace-nowrap ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            <span className="text-[.73rem] tracking-[.2em] uppercase font-semibold text-cyan px-9">{item}</span>
            <span className="text-orange text-[.6rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
