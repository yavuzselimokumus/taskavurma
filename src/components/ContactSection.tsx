import { Globe, MapPin, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { restaurant } from "@/lib/restaurant";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <ScrollReveal className="rounded-md border border-cream-line bg-cream-dim p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-charcoal md:text-3xl">
                {restaurant.name}
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-charcoal/65">
                <MapPin size={15} className="shrink-0" />
                {restaurant.address.full}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-charcoal/65">
                <Globe size={15} className="shrink-0" />
                {restaurant.website}
              </p>
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-2 gap-3 ${
              restaurant.whatsappNumber ? "sm:grid-cols-4" : "sm:grid-cols-3"
            }`}
          >
            <Button
              href={restaurant.phone.href}
              variant="secondary"
              tone="light"
              icon={<Phone size={17} />}
              className="!px-3 text-sm"
            >
              Ara
            </Button>
            {restaurant.whatsappNumber ? (
              <Button
                href={`https://wa.me/${restaurant.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                tone="light"
                icon={<MessageCircle size={17} />}
                className="!px-3 text-sm"
              >
                WhatsApp
              </Button>
            ) : null}
            <Button
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              tone="light"
              icon={<MapPin size={17} />}
              className="!px-3 text-sm"
            >
              Yol Tarifi
            </Button>
            <Button
              href={restaurant.orderUrl}
              variant="primary"
              tone="light"
              icon={<ShoppingBag size={17} />}
              className="!px-3 text-sm"
            >
              Sipariş Ver
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
