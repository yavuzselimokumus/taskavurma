import Image from "next/image";
import { MapPin, Phone, Star } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
import { IMAGES, imageUrl } from "@/lib/images";
import Button from "./Button";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] items-end overflow-hidden bg-charcoal md:min-h-[100svh] md:items-center"
    >
      <div className="absolute inset-0">
        <Image
          src={imageUrl(IMAGES.hero, 1920, 1440)}
          alt={IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-32 md:px-8 md:pb-24 md:pt-40">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-gold-light uppercase">
            <MapPin size={16} className="shrink-0" />
            Kartal · Atalar
          </p>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] text-cream sm:text-6xl md:text-7xl">
            Taş Gibi Değil,
            <br />
            <span className="text-gold-light">Taş Kavurma.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/85 md:text-lg">
            Usta ellerden çıkan, sıcak servis edilen gerçek Türk kavurma
            lezzeti. Kartal&apos;da sofranıza bekliyoruz.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#menu" tone="dark" variant="primary">
              Menüyü İncele
            </Button>
            <Button
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="dark"
              variant="secondary"
            >
              Yol Tarifi
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/80">
            <span className="flex items-center gap-1.5 font-medium">
              <Star size={16} className="fill-gold-light text-gold-light" />
              {restaurant.rating} ★ Google
            </span>
            <span className="h-1 w-1 rounded-full bg-cream/30" />
            <span>{restaurant.reviewCount.toLocaleString("tr-TR")}+ yorum</span>
            <span className="h-1 w-1 rounded-full bg-cream/30" />
            <span>{restaurant.closingTimeLabel}</span>
          </div>

          <div className="mt-6">
            <a
              href={restaurant.phone.href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cream/70 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream hover:decoration-gold-light"
            >
              <Phone size={15} />
              Telefonla Ara — {restaurant.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
