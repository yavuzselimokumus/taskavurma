import { Clock, MapPin, Phone } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";
import OpeningHours from "./OpeningHours";

export default function LocationSection() {
  const mapQuery = encodeURIComponent(restaurant.address.full);
  const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section id="iletisim" className="bg-cream-dim py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Konum
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Kartal&apos;da Sofranıza
            <br className="hidden sm:block" /> Bekliyoruz.
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          <ScrollReveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-cream-line md:aspect-auto md:h-full md:min-h-[380px]">
              <iframe
                title="Taş Kavurma konum haritası"
                src={mapEmbedSrc}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal className="flex flex-col gap-6">
            <div className="rounded-md border border-cream-line bg-cream p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="font-display text-lg font-bold text-charcoal">
                    Adres
                  </p>
                  <p className="mt-1 select-all text-[15px] leading-relaxed text-charcoal/70">
                    {restaurant.address.line1}
                    <br />
                    {restaurant.address.line2}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="font-display text-lg font-bold text-charcoal">
                    Telefon
                  </p>
                  <a
                    href={restaurant.phone.href}
                    className="mt-1 inline-block text-[15px] text-charcoal/70 underline decoration-charcoal/20 underline-offset-2 hover:text-ember"
                  >
                    {restaurant.phone.display}
                  </a>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-ember" />
                <div>
                  <p className="font-display text-lg font-bold text-charcoal">
                    Çalışma Saatleri
                  </p>
                  <p className="mt-1 text-[15px] text-charcoal/70">
                    {restaurant.closingTimeLabel}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={restaurant.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  tone="light"
                  className="flex-1"
                >
                  Yol Tarifi Al
                </Button>
                <Button
                  href={restaurant.phone.href}
                  variant="secondary"
                  tone="light"
                  className="flex-1"
                >
                  Telefonla Ara
                </Button>
              </div>
            </div>

            <OpeningHours />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
