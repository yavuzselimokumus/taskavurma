"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_IMAGES, imageUrl, type DemoImage } from "@/lib/images";
import ScrollReveal from "./ScrollReveal";

const TABS = [
  { id: "kavurma", label: "Kavurma" },
  { id: "izgara", label: "Izgara" },
  { id: "sofra", label: "Sofra" },
  { id: "mekan", label: "Mekan" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<TabId>("kavurma");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images: DemoImage[] = GALLERY_IMAGES[activeTab];

  const close = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i - 1 + images.length) % images.length
      ),
    [images.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, next, prev]);

  return (
    <section id="galeri" className="bg-cream-dim py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Galeri
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Sofradan Kareler
          </h2>
        </ScrollReveal>

        <div className="mt-8 flex justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "border-ember bg-ember text-cream"
                  : "border-cream-line bg-cream text-charcoal/70 hover:border-ember/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <button
              key={img.id + i}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className={`group relative overflow-hidden rounded-sm ${
                i === 0 ? "col-span-2 aspect-[16/10] md:col-span-2 md:aspect-square" : "aspect-square"
              }`}
              aria-label={`${img.alt} — büyüt`}
            >
              <Image
                src={imageUrl(img, 700, 700)}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeri görüntüleyici"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Kapat"
            onClick={close}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-cream hover:bg-white/10"
          >
            <X size={26} />
          </button>

          <button
            type="button"
            aria-label="Önceki görsel"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-cream hover:bg-white/10 md:left-6"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="relative h-[70vh] w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={imageUrl(images[lightboxIndex], 1400, 1400)}
              alt={images[lightboxIndex].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Sonraki görsel"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-cream hover:bg-white/10 md:right-6"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
