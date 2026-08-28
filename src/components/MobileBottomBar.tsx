import { MapPin, Phone, ShoppingBag } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

export default function MobileBottomBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-charcoal-line bg-charcoal md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={restaurant.phone.href}
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-cream/90 active:bg-white/5"
      >
        <Phone size={19} />
        <span className="text-[11px] font-medium">Ara</span>
      </a>
      <a
        href={restaurant.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 border-x border-charcoal-line text-cream/90 active:bg-white/5"
      >
        <MapPin size={19} />
        <span className="text-[11px] font-medium">Yol Tarifi</span>
      </a>
      <a
        href={restaurant.orderUrl}
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 bg-ember text-cream active:bg-ember-dark"
      >
        <ShoppingBag size={19} />
        <span className="text-[11px] font-bold">Sipariş Ver</span>
      </a>
    </div>
  );
}
