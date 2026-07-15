import { useEffect, useState } from 'react';
import { Menu, X, Orbit } from 'lucide-react';

const navLinks = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'التطبيقات', href: '#apps' },
  { label: 'المميزات', href: '#features' },
  { label: 'المعرض', href: '#gallery' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'الدعم الفني', href: '#support' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-sm shadow-slate-200/50 border-b border-slate-200/60' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-shadow">
            <Orbit className="w-6 h-6 text-white" strokeWidth={2.5} />
            <div className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold text-slate-900" style={{ fontFamily: 'Cairo, sans-serif' }}>
              مدار تيك
            </span>
            <span className="text-[10px] font-bold text-teal-600 tracking-wider">MADAR TECH</span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 rounded-lg text-[15px] font-bold text-slate-600 hover:text-teal-700 hover:bg-teal-50/60 transition-all"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="#apps" className="btn-primary">
            تحميل التطبيقات
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="القائمة"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden glass border-t border-slate-200/60 animate-fade-up">
          <ul className="container-x py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-lg text-[15px] font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#apps" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                تحميل التطبيقات
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
