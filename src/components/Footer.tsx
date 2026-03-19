const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#partners', label: 'Partners' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[hsl(215_70%_8%)] border-t border-[hsl(var(--border))] px-[4%] py-7 flex flex-col md:flex-row items-center justify-between gap-4">
      <a href="#home" className="font-display text-[1.15rem] tracking-[.1em] text-muted-foreground no-underline">
        SHRIPRAJNA&nbsp;<em className="not-italic text-cyan">INNOVATIONS</em>
      </a>
      <nav className="flex gap-6">
        {LINKS.map(({ href, label }) => (
          <a key={href} href={href} className="text-muted-foreground text-[.78rem] no-underline transition-colors duration-200 hover:text-cyan">
            {label}
          </a>
        ))}
      </nav>
      <p className="text-muted-foreground text-[.78rem]">
        © 2024 Shriprajna Industries LLP &nbsp;·&nbsp; Hubballi, Karnataka
      </p>
    </footer>
  );
}
