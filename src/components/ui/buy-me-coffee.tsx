import { Coffee } from "lucide-react";

type BuyMeCoffeeTone = "light" | "outline" | "accent";

type BuyMeCoffeeProps = {
  href: string;
  tone?: BuyMeCoffeeTone;
  actionLabel?: string;
};

const TONE_CLASSES: Record<BuyMeCoffeeTone, string> = {
  light: "bg-[#ebedef] text-[#8f240d] hover:scale-[1.03]",
  outline:
    "border border-[#ebedef]/35 text-[#ebedef] hover:border-[#ebedef]/70 hover:bg-[#ebedef]/10",
  accent: "bg-[#8f240d] text-[#ebedef] hover:scale-[1.03]",
};

export function BuyMeCoffee({
  href,
  tone = "light",
  actionLabel = "Buy me a coffee",
}: BuyMeCoffeeProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-transform ${TONE_CLASSES[tone]}`}
    >
      <Coffee className="h-4 w-4" />
      {actionLabel}
    </a>
  );
}
