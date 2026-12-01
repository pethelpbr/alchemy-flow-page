import type React from "react";
import { BuyButton } from "@/components/ui/BuyButton";
import { brl, isOwnKit, keepsCommercialOrder, variantTotals, type Variant } from "@/lib/product";
import { cn } from "@/lib/utils";
import { useOffer } from "@/lib/offer-context";
import { goToCheckout, kitFromVariant } from "@/lib/tracking";
import nutraHelpPot from "@/assets/kit-1-pote.png.asset.json";
import kit3PotesBrinde from "@/assets/kit-3-potes-v4.png.asset.json";
import kit3Plain from "@/assets/kit-3-potes-v4.png.asset.json";
import kit2Potes from "@/assets/kit-2-potes-v4.png.asset.json";
import kitBf3Card from "@/assets/kit-bf-3-card.png.asset.json";
import kitBf2Card from "@/assets/kit-bf-2-card.png.asset.json";
import kitBfDuo1Card from "@/assets/bf-duo-kit-1-card.png.asset.json";
import kitBfDuo2Card from "@/assets/bf-duo-kit-2-card.png.asset.json";
import kitBfDuo3Card from "@/assets/bf-duo-kit-3-card.png.asset.json";

/** Fotos usadas só nos cards da seção de oferta (modo unboxed), por id de kit. */
const unboxedCardImages: Record<string, string> = {
  "bf-2": kitBf2Card.url,
  "bf-3": kitBf3Card.url,
  // Só o kit de 1 pote da /black-friday-duo; os demais seguem usando variant.image.
  "bf-duo-1": kitBfDuo1Card.url,
  "bf-duo-2": kitBfDuo2Card.url,
  "bf-duo-3": kitBfDuo3Card.url,
};

/** Escala por kit no modo unboxed. Sem ela, a foto larga da duo sai do card. */
const unboxedCardScales: Record<string, number> = {
  "bf-duo-1": 0.65,
  "bf-duo-2": 0.85,
  "bf-duo-3": 0.88,
};

export function FinalOffer({
  selected,
  onSelect,
  heading,
  subheading,
  className,
  unboxed = false,
}: {
  selected: Variant;
  onSelect: (v: Variant) => void;
  heading?: React.ReactNode;
  subheading?: string | null;
  addonIds: string[];
  onToggleAddon: (id: string) => void;
  className?: string;
  /** Produtos soltos sobre o fundo da seção, sem card/caixa atrás. */
  unboxed?: boolean;
}) {
  const { variants, bundleImages } = useOffer();
  const orderedVariants = keepsCommercialOrder(variants)
    ? [...variants]
    : [...variants].sort((a, b) => b.units - a.units);

  return (
    <section className={`section bg-background ${className ?? ""}`}>
      <div id="comprar" className="container-x scroll-mt-28">
        <div className="mx-auto max-w-3xl pb-2 text-center md:max-w-5xl">
          <p className="text-xs font-bold uppercase text-primary">Escolha o seu kit</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-foreground lg:text-5xl">
            {heading ?? (<><span className="md:whitespace-nowrap">Hoje à noite ele vai se coçar de novo.</span>
            <br />
            Ou não.</>)}
          </h2>
          {subheading !== null && (
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              {subheading ?? "A diferença entre uma noite e outra são trinta segundos por dia."}
            </p>
          )}
        </div>
        <div
          className={cn(
            "mx-auto grid gap-4 pt-12 md:items-stretch",
            orderedVariants.length === 2
              ? "max-w-3xl md:grid-cols-2"
              : "max-w-5xl md:grid-cols-3",
          )}
        >
          {orderedVariants.map((variant) => {
            const isActive = selected.id === variant.id;
            const isBestChoice = variant.id === "3-un-brinde" || variant.badge === "Mais vendido";
            const hasFreeShipping = variant.freeShipping ?? variant.units > 1;
            const displayedTotal = variantTotals(variant).total + (variant.shipping ?? 0);

            return (
              <article
                key={variant.id}
                onClick={() => onSelect(variant)}
                aria-selected={isActive}
                className={cn(
                  "relative mx-auto flex w-full max-w-[330px] cursor-pointer flex-col text-center transition-all duration-300 sm:max-w-none",
                  "rounded-xl border px-4 pb-4 pt-7 sm:px-5 sm:pb-5",
                  isActive
                    ? "border-primary bg-[color-mix(in_oklab,var(--primary)_7%,var(--card))] shadow-card"
                    : "border-border bg-card hover:border-primary",
                )}
              >
                {isBestChoice && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-t-lg bg-primary px-6 py-2.5 text-xs font-bold uppercase text-primary-foreground sm:text-sm">
                    Melhor escolha
                  </span>
                )}

                {unboxed ? (
                  <div>
                    <img
                      src={unboxedCardImages[variant.id] ?? variant.image ?? kit3PotesBrinde.url}
                      alt={isOwnKit(variant.id) ? variant.label : `${variant.units} NutraHelp`}
                      loading="lazy"
                      className="mx-auto h-56 w-full object-contain sm:h-60"
                      // Normalize against the PataHelp tin, not the overall kit width.
                      style={{ transform: `scale(${unboxedCardScales[variant.id] ?? (variant.units === 1 ? 1.34 : variant.units === 2 ? 1.26 : 1.24)})` }}
                    />
                  </div>
                ) : bundleImages ? (
                  <div className="relative mx-auto flex h-56 w-full max-w-80 items-end justify-center overflow-hidden rounded-xl bg-foreground p-2 sm:h-60 sm:max-w-none">
                    {variant.image ? (
                      <img src={variant.image} alt={`${variant.units} NutraHelp`} loading="lazy" className="h-full w-full rounded-lg object-cover" />
                    ) : (
                      <>
                        <img src={variant.units === 3 ? kit3Plain.url : variant.units === 2 ? kit2Potes.url : nutraHelpPot.url} alt={`${variant.units} NutraHelp`} loading="lazy" className="h-full w-full object-contain mix-blend-multiply" />
                        <div className="absolute bottom-2 right-2 flex items-end gap-1">
                          {bundleImages.map((b) => (
                            <img key={b.alt} src={b.src} alt={b.alt} loading="lazy" className="h-20 w-auto object-contain mix-blend-multiply sm:h-24" />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ) : isBestChoice ? (
                  <img
                    src={kit3PotesBrinde.url}
                    alt="3 potes de NutraHelp + PataHelp de brinde"
                    loading="lazy"
                    className="mx-auto h-56 w-full max-w-80 scale-[1.20] object-contain sm:h-60 sm:max-w-none"
                  />
                ) : variant.units === 2 ? (
                  <img
                    src={kit2Potes.url}
                    alt="2 potes de NutraHelp"
                    loading="lazy"
                    className="mx-auto h-56 w-full max-w-80 scale-[1.26] object-contain sm:h-60 sm:max-w-none"
                  />
                ) : (
                  <img
                    src={nutraHelpPot.url}
                    alt="1 pote de NutraHelp"
                    loading="lazy"
                    className="mx-auto h-56 w-full max-w-80 scale-[1.06] object-contain sm:h-60 sm:max-w-none"
                  />
                )}

                <div className="mt-2 flex min-h-8 flex-wrap items-center justify-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-bold uppercase",
                      hasFreeShipping
                        ? "bg-shipping text-shipping-foreground"
                        : "bg-ink text-primary-foreground",
                    )}
                  >
                    {hasFreeShipping ? "Frete grátis" : "Frete fixo"}
                  </span>
                  {(variant.tag || (isBestChoice && !variant.id.startsWith("bf-") && !isOwnKit(variant.id))) && (
                    <span className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-bold uppercase",
                      variant.tag === "Brinde" ? "bg-shipping text-shipping-foreground" : "bg-gift text-gift-foreground",
                    )}>
                      {variant.tag ?? "Brinde"}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-sans text-2xl font-bold leading-none text-foreground">{variant.label}</h2>
                <p className="mt-1 min-h-6 text-sm text-muted-foreground">
                  {variant.detail ?? (variant.units === 1
                    ? `${brl(variant.unitPrice)} + ${brl(variant.shipping ?? 0)} de frete`
                    : `${brl(variant.perPot ?? variant.unitPrice)} por pote${isBestChoice ? " + PataHelp" : ""}`)}
                </p>

                <div className="mt-4 min-h-5 text-sm text-muted-foreground line-through">
                  {variant.compareAt ? brl(variant.compareAt) : null}
                </div>
                <p
                  className={cn(
                    "mt-1 text-3xl font-bold leading-none transition-colors duration-300 sm:text-4xl",
                    isActive ? "text-primary" : "text-ink",
                  )}
                >
                  {brl(displayedTotal)}
                </p>
                <p className={cn("mt-1 text-sm text-muted-foreground", variant.hideInstallments && "invisible")}>
                  ou {variant.installments}x de {brl(variant.installmentValue ?? displayedTotal / variant.installments)}
                </p>

                <p className="mt-4 min-h-6 text-sm font-bold text-terracotta">
                  {variant.savings ? `Economize ${brl(variant.savings).replace(",00", "")}` : null}
                </p>

                <BuyButton
                  size="md"
                  className="mx-auto mt-auto w-full max-w-64 rounded-full px-6 text-sm font-bold uppercase tracking-normal"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelect(variant);
                    if (variant.checkoutUrl) {
                      void goToCheckout(variant.checkoutUrl, kitFromVariant(variant));
                      return;
                    }
                    document.querySelector("#comprar")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Quero este!
                </BuyButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}