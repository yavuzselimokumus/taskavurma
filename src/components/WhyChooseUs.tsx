import { Clock3, Ham, ShoppingBag, Soup, UtensilsCrossed } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: Ham,
    title: "Gerçek Türk Mutfağı",
    description:
      "Kavurma, ızgara ve geleneksel yan lezzetlerle klasik bir Türk sofrası.",
  },
  {
    icon: Soup,
    title: "Bol ve Doyurucu Sofralar",
    description: "Paylaşmaya değer, cömert porsiyonlarla hazırlanan yemekler.",
  },
  {
    icon: UtensilsCrossed,
    title: "Yerinde Servis",
    description: "Restoranda sıcak, konforlu bir ortamda oturarak yeme keyfi.",
  },
  {
    icon: ShoppingBag,
    title: "Paket Servis",
    description: "Gel-al veya paket seçenekleriyle Taş Kavurma her yerde.",
  },
  {
    icon: Clock3,
    title: "Gece 02:00'ye Kadar Açık",
    description: "Geç saatlerde de sıcak yemek arayanlar için kapımız açık.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal className="max-w-xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            Neden Biz?
          </p>
          <h2 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
            Neden Taş Kavurma?
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <ScrollReveal key={title} delay={i * 60}>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/10 text-ember">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
                {description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
