import { Clock, ShoppingBag, Star, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

const items = [
  {
    icon: Star,
    title: `${restaurant.rating} / 5`,
    subtitle: `${restaurant.reviewCount.toLocaleString("tr-TR")}+ Google Yorumu`,
  },
  {
    icon: UtensilsCrossed,
    title: "Türk Mutfağı",
    subtitle: restaurant.category,
  },
  {
    icon: Clock,
    title: "02:00'ye Kadar",
    subtitle: "Gece geç saatlere açık",
  },
  {
    icon: ShoppingBag,
    title: "Gel-Al & Paket",
    subtitle: "Yerinde servis de mevcut",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Güven göstergeleri"
      className="border-b border-cream-line bg-cream-dim"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex snap-x gap-6 overflow-x-auto py-6 no-scrollbar md:grid md:grid-cols-4 md:gap-8 md:overflow-visible md:py-8">
          {items.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex min-w-[220px] shrink-0 items-center gap-3.5 snap-start md:min-w-0"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-charcoal text-gold-light">
                <Icon size={20} />
              </div>
              <div>
                <p className="font-display text-lg font-bold leading-tight text-charcoal">
                  {title}
                </p>
                <p className="text-sm text-charcoal/65">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
