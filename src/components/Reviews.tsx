import { ExternalLink, Star } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  "Bol porsiyon",
  "Sıcak servis",
  "Hızlı teslimat",
  "Geç saatlere kadar açık",
];

export default function Reviews() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <ScrollReveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Google Yorumları
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Misafirlerimiz Ne Diyor?
          </h2>

          <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-4 rounded-md border border-cream-line bg-cream-dim px-8 py-10">
            <span className="font-display text-6xl font-black text-charcoal">
              {restaurant.rating}
            </span>
            <div className="flex items-center gap-1 text-gold" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={22}
                  className={
                    i < Math.round(restaurant.rating)
                      ? "fill-gold text-gold"
                      : "fill-transparent text-cream-line"
                  }
                />
              ))}
            </div>
            <p className="text-sm font-medium text-charcoal/65">
              {restaurant.reviewCount.toLocaleString("tr-TR")}+ Google değerlendirmesi
            </p>
          </div>

          <div className="mx-auto mt-8 flex max-w-lg flex-wrap justify-center gap-2.5">
            {highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-cream-line bg-cream px-4 py-1.5 text-sm text-charcoal/70"
              >
                {h}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Button
              href={restaurant.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              tone="light"
              icon={<ExternalLink size={16} />}
            >
              Google&apos;da Tüm Yorumları Gör
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
