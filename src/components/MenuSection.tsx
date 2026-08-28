"use client";

import { useState } from "react";
import { MENU_CATEGORIES } from "@/lib/menu-data";
import { restaurant } from "@/lib/restaurant";
import MenuCard from "./MenuCard";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

export default function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const active = MENU_CATEGORIES.find((c) => c.id === activeId) ?? MENU_CATEGORIES[0];

  return (
    <section id="menu" className="bg-cream-dim py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <ScrollReveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Menü
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Sofranıza Ne Gelsin?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/65">
            Aşağıdaki kategoriler örnek menü düzenini gösterir; güncel menü ve
            fiyatlar için restoranımızla iletişime geçebilirsiniz.
          </p>
        </ScrollReveal>

        <div
          role="tablist"
          aria-label="Menü kategorileri"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 no-scrollbar md:flex-wrap md:justify-center"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-ember bg-ember text-cream"
                    : "border-cream-line bg-cream text-charcoal/70 hover:border-ember/40 hover:text-charcoal"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          key={active.id}
          className="mt-10 rounded-md border border-cream-line bg-cream px-5 py-6 sm:px-8 sm:py-8"
        >
          <p className="mb-2 text-sm text-charcoal/55">{active.description}</p>
          <div>
            {active.items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button href={restaurant.orderUrl} variant="primary" tone="light">
            Online Sipariş Ver
          </Button>
        </div>
      </div>
    </section>
  );
}
