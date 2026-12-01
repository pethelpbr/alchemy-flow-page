import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import type { MarqueeItem } from "@/components/MarqueeStrip";
import { Footer } from "@/components/Footer";
import { StickyMobileBuy } from "@/components/StickyMobileBuy";
import type { useCart } from "@/lib/use-cart";
import { scrollToOffer } from "@/lib/scroll-to-offer";

type Cart = ReturnType<typeof useCart>;

/** Base compartilhada das landing pages por dor (/pele, /mobilidade, /intestino...). */
export function LandingLayout({ cart, children, className, marqueeItems, topStrip, mobileAction }: { cart?: Cart; children: ReactNode; className?: string; marqueeItems?: MarqueeItem[] | undefined; topStrip?: ReactNode; mobileAction?: ReactNode }) {
  const goToOffer = () => scrollToOffer();
  return (
    <div className={`min-h-screen bg-background text-foreground ${className ?? ""}`}>
      <Header onBuy={goToOffer} marqueeItems={marqueeItems} topStrip={topStrip} />
      <main>{children}</main>
      <Footer />
      {cart && <StickyMobileBuy selected={cart.selected} onBuy={goToOffer} addonsExtra={cart.addonsExtra} />}
      {mobileAction}
    </div>
  );
}
