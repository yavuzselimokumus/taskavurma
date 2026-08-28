"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, restaurant } from "@/lib/restaurant";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? "bg-charcoal/95 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Ana navigasyon"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"
        >
          <Link
            href="/#top"
            className="flex items-center gap-2.5 font-display text-xl font-bold tracking-wide text-cream md:text-2xl"
          >
            <Image
              src="/logo.png"
              alt="Taş Kavurma logosu"
              width={44}
              height={44}
              className="h-9 w-9 rounded-full md:h-11 md:w-11"
              priority
            />
            <span>TAŞ KAVURMA</span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative text-sm font-medium tracking-wide text-cream/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-light transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button href={restaurant.orderUrl} tone="dark" className="!px-5 !py-2.5 !text-sm">
              Sipariş Ver
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-cream md:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col justify-center px-8">
          <ul className="flex flex-col gap-6">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className="transition-all duration-300"
                style={{
                  transitionDelay: open ? `${i * 60}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(10px)",
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl font-semibold text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4">
            <Button href={restaurant.orderUrl} tone="dark" onClick={() => setOpen(false)}>
              Sipariş Ver
            </Button>
            <Button
              href={restaurant.phone.href}
              variant="secondary"
              tone="dark"
              icon={<Phone size={18} />}
              onClick={() => setOpen(false)}
            >
              {restaurant.phone.display}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
