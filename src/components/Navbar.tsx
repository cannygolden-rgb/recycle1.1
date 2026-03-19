import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#partners', label: 'Partners' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
];

import logo from '@/assets/s_logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[4%] py-[1.1rem] transition-all duration-500 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-xl shadow-[0_1px_0_hsl(var(--border)),0_8px_40px_rgba(0,0,0,.4)]'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center no-underline hover:opacity-80 transition-opacity">
        <img src={logo} alt="Shriprajna Innovations Logo" className="w-[288px] h-[123px] object-contain" />
      </a>

      {/* Links */}
      <ul className="hidden md:flex gap-10 list-none m-0 p-0">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={(e) => handleScrollTo(e, href)}
              className="text-muted-foreground text-[.78rem] font-medium tracking-[.12em] uppercase no-underline relative pb-1
                after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-cyan after:transition-[width] after:duration-300
                hover:text-foreground hover:after:w-full transition-colors duration-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        onClick={(e) => handleScrollTo(e, '#contact')}
        className="hidden md:inline-flex items-center bg-cyan text-[hsl(var(--navy))] font-bold text-[.78rem] tracking-[.1em] uppercase
          px-6 py-2.5 rounded-sm no-underline transition-all duration-200 whitespace-nowrap
          hover:bg-white hover:shadow-[0_0_20px_rgba(0,196,224,.4)]"
      >
        Get in Touch
      </a>
    </nav>
  );
}
