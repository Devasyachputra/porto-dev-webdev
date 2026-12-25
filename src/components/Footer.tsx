import { MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, navLinks } from '../data/contact';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-canvas pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">Fullstack Web Development &amp; Jasa Tugas Web</p>
        </div>

        <nav aria-label="Tautan footer">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Menu</h2>
          <ul className="mt-3 grid grid-cols-2 gap-1 md:mt-4 md:grid-cols-1 md:gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-sm text-muted transition-colors hover:text-foreground md:min-h-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Kontak</h2>
          <ul className="mt-3 space-y-1 md:mt-4 md:space-y-3">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 text-sm text-muted transition-colors hover:text-foreground md:min-h-0"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-mono">{WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 text-sm text-muted transition-colors hover:text-foreground md:min-h-0"
              >
                <InstagramIcon className="h-4 w-4 text-accent" />
                <span className="font-mono">{INSTAGRAM_HANDLE}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="mx-auto max-w-6xl px-5 py-5 text-center font-mono text-xs text-muted sm:px-6">© 2026 dev_webdev</p>
      </div>
    </footer>
  );
}
