'use client';

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.16),_transparent_28%),linear-gradient(135deg,_#050505_0%,_#0f0f0f_100%)] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-[0.3em] text-[#d4af37] uppercase">
            Riyadvi
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm transition ${isActive ? 'text-[#d4af37]' : 'text-slate-300 hover:text-white'}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            className="rounded-full border border-[#d4af37]/50 bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#f3c549]"
          >
            Book a Call
          </Link>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-200px)] w-full max-w-7xl flex-col px-6 py-10 lg:px-8 lg:py-16">
        {children}
      </main>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
        <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="rounded-full border border-[#d4af37]/30 bg-black/80 px-4 py-3 text-sm font-semibold text-[#f7d775] backdrop-blur">
          💬 Chat
        </a>
        <Link href="/contact" className="rounded-full bg-[#d4af37] px-4 py-3 text-sm font-semibold text-black">
          📅 Calendly
        </Link>
      </div>

      <footer className="border-t border-white/10 bg-black/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Riyadvi Software Technologies. Premium digital products for ambitious teams.</p>
          <div className="flex gap-4">
            <Link href="/services" className="hover:text-white">Services</Link>
            <Link href="/portfolio" className="hover:text-white">Portfolio</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
