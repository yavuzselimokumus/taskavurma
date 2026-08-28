import Image from "next/image";
import type { MenuItem } from "@/lib/menu-data";
import { imageUrl } from "@/lib/images";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group flex gap-4 border-b border-cream-line py-5 first:pt-0 last:border-b-0">
      {item.image ? (
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm sm:h-24 sm:w-24">
          <Image
            src={imageUrl(item.image, 200, 200)}
            alt={item.image.alt}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      ) : (
        <div
          aria-hidden
          className="hidden h-20 w-20 shrink-0 rounded-sm bg-cream-dim sm:block sm:h-24 sm:w-24"
        />
      )}

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-charcoal">
            {item.name}
          </h3>
          <span className="shrink-0 whitespace-nowrap font-display text-lg font-bold text-ember">
            {item.price ?? ""}
          </span>
        </div>
        {item.badge && (
          <span className="mt-1 inline-flex w-fit items-center rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gold-dark">
            {item.badge}
          </span>
        )}
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
          {item.description}
        </p>
        {!item.price && (
          <p className="mt-1.5 text-xs font-medium text-charcoal/45">
            Fiyat için güncel menüyü inceleyin
          </p>
        )}
      </div>
    </div>
  );
}
