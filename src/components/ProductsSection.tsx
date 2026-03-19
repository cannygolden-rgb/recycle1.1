import { useState, useEffect, useRef, useCallback } from 'react';
import { PRODUCTS, CATEGORIES, type Product } from '@/data/products';

const CAT_COLORS: Record<string, string> = {
  segregation: '#00C4E0',
  shredding:   '#F96A2E',
  composting:  '#4CAF50',
  sanitation:  '#9C27B0',
  transport:   '#FF9800',
  cleaning:    '#2196F3',
  utility:     '#607D8B',
};

/* ── LIGHTBOX ── */
function Lightbox({ product, onClose }: { product: Product | null; onClose: () => void }) {
  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [product, onClose]);

  if (!product) return null;
  const accent = CAT_COLORS[product.category];

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-[rgba(5,15,30,.93)] backdrop-blur-md" />

      <div
        className="relative z-10 w-full max-w-2xl bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl overflow-hidden"
        style={{ animation: 'lbIn .35s cubic-bezier(.22,1,.36,1)' }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 text-white border-0 cursor-pointer flex items-center justify-center text-base transition-all duration-200 hover:rotate-90 hover:bg-orange"
          aria-label="Close"
        >✕</button>

        {/* Product photo */}
        <div className="w-full h-64 overflow-hidden bg-[hsl(215_70%_8%)]" style={{ animation: 'float 4s ease-in-out infinite' }}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-7">
          <p className="text-[.68rem] font-bold tracking-[.18em] uppercase mb-2" style={{ color: accent }}>
            {product.category}
          </p>
          <h2 className="font-heading text-2xl font-extrabold text-foreground mb-3">{product.name}</h2>
          <p className="text-muted-foreground text-[.9rem] leading-[1.78] mb-4">{product.description}</p>
          <p className="text-orange text-[.82rem] font-bold uppercase tracking-[.09em]">
            ⬥ Capacity / Output: {product.capacity}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes lbIn { from { opacity:0; transform:scale(.88) translateY(24px); } to { opacity:1; transform:none; } }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      `}</style>
    </div>
  );
}

/* ── PRODUCT CARD ── */
function ProductCard({ product, onClick }: { product: Product; onClick: (p: Product) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const accent = CAT_COLORS[product.category];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.disconnect(); }
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    e.currentTarget.style.transform = `translateY(-8px) perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  };

  return (
    <div
      ref={ref}
      onClick={() => onClick(product)}
      onMouseMove={handleMouseMove}
      className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg overflow-hidden cursor-pointer group"
      style={{
        opacity: 0,
        transform: 'translateY(60px)',
        transition: 'opacity .7s ease, transform .7s ease, border-color .3s, box-shadow .35s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = accent;
        e.currentTarget.style.boxShadow = `0 0 40px ${accent}30`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.transform = '';
      }}
    >
      {/* Photo */}
      <div className="relative h-48 overflow-hidden bg-[hsl(215_70%_8%)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Category badge */}
        <span
          className="absolute top-3 left-3 text-[.62rem] font-bold tracking-[.14em] uppercase px-2.5 py-1 rounded-sm backdrop-blur-sm"
          style={{
            background: `${accent}22`,
            border: `1px solid ${accent}55`,
            color: accent,
          }}
        >
          {product.category}
        </span>
        {/* Zoom hint */}
        <span className="absolute bottom-2.5 right-2.5 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          🔍
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-[.97rem] text-foreground mb-2 leading-snug">{product.name}</h3>
        <p className="text-muted-foreground text-[.84rem] leading-[1.65] mb-3 line-clamp-2">{product.description}</p>
        <p className="text-[.68rem] font-bold tracking-[.09em] uppercase flex items-center gap-1.5" style={{ color: accent }}>
          <span style={{ fontSize: '.45rem' }}>◆</span> {product.capacity}
        </p>
      </div>
    </div>
  );
}

/* ── PRODUCTS SECTION ── */
export default function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Product | null>(null);
  const handleClose = useCallback(() => setSelected(null), []);

  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <section id="products" className="bg-[hsl(var(--background))] py-24 px-[4%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="flex items-center gap-2 text-orange text-[.7rem] tracking-[.25em] uppercase font-bold mb-3">
          <span className="w-5 h-[2px] bg-orange" /> What We Offer
        </p>
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] mb-2">
          Complete Product Catalogue
        </h2>
        <p className="text-muted-foreground font-light text-[.97rem] leading-[1.8] max-w-lg mb-8">
          Every product from our 2024 catalogue — click any card to view details.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`text-[.72rem] tracking-[.1em] uppercase font-medium px-4 py-2 rounded-sm border cursor-pointer transition-all duration-200 font-body
                ${activeFilter === key
                  ? 'bg-cyan border-cyan text-[hsl(var(--navy))] font-bold'
                  : 'bg-transparent border-[hsl(var(--border))] text-muted-foreground hover:border-cyan hover:text-cyan'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onClick={setSelected} />
          ))}
        </div>
      </div>

      <Lightbox product={selected} onClose={handleClose} />
    </section>
  );
}
