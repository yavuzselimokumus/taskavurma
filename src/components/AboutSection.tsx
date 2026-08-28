import Image from "next/image";
import { IMAGES, imageUrl } from "@/lib/images";
import ScrollReveal from "./ScrollReveal";
import Button from "./Button";

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <ScrollReveal className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm md:aspect-[3/4]">
            <Image
              src={imageUrl(IMAGES.about, 900, 1100)}
              alt={IMAGES.about.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <span className="absolute -bottom-5 -right-4 select-none font-display text-7xl font-black text-ember/10 md:-right-8 md:text-9xl">
            01
          </span>
        </ScrollReveal>

        <ScrollReveal className="order-1 md:order-2">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Kavurmanın Adresi
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight text-charcoal md:text-5xl">
            Bizim İşimiz
            <br />
            Kavurma.
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/75 md:text-base">
            <p>
              Taş Kavurma&apos;da mutfağımızın merkezinde geleneksel Türk
              kavurma pişirme yöntemi var. Et, sac ve sahanda kendi yağında,
              sabırla ve doğru pişirme süresiyle hazırlanır.
            </p>
            <p>
              Amacımız basit: bol porsiyonlu, sıcacık servis edilen, gerçek
              bir Türk sofrası deneyimi sunmak — ister restoranda oturarak,
              ister paket olarak.
            </p>
          </div>
          <div className="mt-8">
            <Button href="#menu" variant="secondary" tone="light">
              Menüyü Gör
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
