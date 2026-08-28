import Image from "next/image";
import { Phone, ShoppingBag } from "lucide-react";
import { IMAGES, imageUrl } from "@/lib/images";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

export default function OrderCTA() {
  return (
    <section id="siparis" className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      <div className="absolute inset-0">
        <Image
          src={imageUrl(IMAGES.orderCta, 1920, 1200)}
          alt={IMAGES.orderCta.alt}
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/90 to-charcoal" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-bold leading-tight text-cream md:text-5xl">
            Canın Kavurma Çektiyse
            <br /> Bekleme.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-cream/75 md:text-base">
            Taş Kavurma lezzetini ister restoranda ister paket olarak tercih
            et.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={restaurant.orderUrl}
              tone="dark"
              variant="primary"
              icon={<ShoppingBag size={18} />}
            >
              Sipariş Ver
            </Button>
            <Button
              href={restaurant.phone.href}
              tone="dark"
              variant="secondary"
              icon={<Phone size={18} />}
            >
              Telefonla Ara
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
