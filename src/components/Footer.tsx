import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { NAV_LINKS, restaurant } from "@/lib/restaurant";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal pb-24 pt-16 text-cream/70 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="Taş Kavurma logosu"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full"
              />
              <p className="font-display text-xl font-bold text-cream">TAŞ KAVURMA</p>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Türk mutfağının sıcak ve doyurucu lezzetleri.
            </p>
            <a
              href={restaurant.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <InstagramIcon />
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cream/50">
              Sayfalar
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-gold-light">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/gizlilik" className="hover:text-gold-light">
                  Gizlilik Politikası
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cream/50">
              İletişim
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{restaurant.address.full}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href={restaurant.phone.href} className="hover:text-gold-light">
                  {restaurant.phone.display}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cream/50">
              Çalışma Saatleri
            </p>
            <p className="mt-4 text-sm">{restaurant.closingTimeLabel}</p>
            <p className="mt-1 text-xs text-cream/45">
              {restaurant.openingHours.note}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row">
          <p>© {year} Taş Kavurma. Tüm hakları saklıdır.</p>
          <p>{restaurant.website}</p>
        </div>

        <div className="mt-4 text-center text-xs text-cream/30">
          <a
            href="https://godicsoft.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-light"
          >
            © 2026 Godicsoft
          </a>
        </div>
      </div>
    </footer>
  );
}
