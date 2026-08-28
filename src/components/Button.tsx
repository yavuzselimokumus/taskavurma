import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Tone = "dark" | "light";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  tone?: Tone;
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold tracking-wide transition-all duration-200 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, Record<Tone, string>> = {
  primary: {
    dark: "bg-ember text-cream hover:bg-ember-light hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(169,46,31,0.6)]",
    light:
      "bg-ember text-cream hover:bg-ember-dark hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(169,46,31,0.45)]",
  },
  secondary: {
    dark: "border-2 border-cream/70 text-cream hover:bg-cream/10 hover:-translate-y-0.5",
    light:
      "border-2 border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal/5 hover:-translate-y-0.5",
  },
  ghost: {
    dark: "text-cream underline underline-offset-4 decoration-gold/60 hover:decoration-gold px-2 py-2",
    light:
      "text-ember underline underline-offset-4 decoration-ember/40 hover:decoration-ember px-2 py-2",
  },
};

export default function Button({
  variant = "primary",
  tone = "light",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant][tone]} ${className}`} {...props}>
      {icon}
      {children}
    </a>
  );
}
