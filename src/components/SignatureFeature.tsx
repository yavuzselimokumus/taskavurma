import Image from "next/image";
import { Flame, Moon, UtensilsCrossed, Wheat } from "lucide-react";
import { IMAGES, imageUrl } from "@/lib/images";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

const points = [
  { icon: Flame, label: "Sıcak servis" },
  { icon: UtensilsCrossed, label: "Özenle hazırlanan et" },
  { icon: Wheat, label: "Türk mutfağının vazgeçilmezleri" },
  { icon: Moon, label: "Gece geç saatlere kadar açık" },
];

export default function SignatureFeature() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 md:py-32">
      <div className="absolute inset-0">
        <Image
          src={imageUrl(IMAGES.signature, 1920, 1400)}
          alt={IMAGES.signature.alt}
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/50" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <ScrollReveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-light">
            Taş Kavurma
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-cream md:text-6xl">
            Kavurma Sevenlerin
            <br />
            Adresi
          </h2>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-5 sm:grid-cols-4">
            {points.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2.5 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-gold-light">
                  <Icon size={20} />
                </span>
                <span className="text-sm leading-snug text-cream/80">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Button href={restaurant.orderUrl} tone="dark" variant="primary">
              Şimdi Sipariş Ver
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
