import { Moon } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";

export default function OpeningHours() {
  return (
    <div className="rounded-md border border-cream-line bg-charcoal p-6 text-cream sm:p-8">
      <div className="flex items-center gap-3">
        <Moon size={20} className="shrink-0 text-gold-light" />
        <p className="font-display text-lg font-bold">Gece 02:00&apos;ye Kadar Açığız</p>
      </div>

      <ul className="mt-5 divide-y divide-cream/10 text-sm">
        {restaurant.openingHours.days.map((day) => (
          <li key={day.label} className="flex items-center justify-between py-2">
            <span className="text-cream/80">{day.label}</span>
            <span className="text-cream/55">{day.hours}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-cream/50">
        {restaurant.openingHours.note}
      </p>

      <div className="mt-5">
        <Button
          href={restaurant.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          tone="dark"
          className="w-full"
        >
          Google&apos;dan Kontrol Et
        </Button>
      </div>
    </div>
  );
}
