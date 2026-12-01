import { motion } from "motion/react";
import { RefreshCw, Lock } from "lucide-react";
import { brl, variantTotals, addonsTotal, addonsCompareAtTotal, addonCatalog, type Variant } from "@/lib/product";
import { ProductSelector } from "@/components/ProductSelector";
import { BuyButton } from "@/components/ui/BuyButton";
import { KitBooster } from "@/components/KitBooster";
import { useOffer } from "@/lib/offer-context";
import { ProductVideoFeedback } from "@/components/ProductVideoFeedback";

const seals = [
  { icon: Lock, label: "Compra segura" },
  { icon: RefreshCw, label: "Garantia de 60 dias" },
];

export function PricingCard({
  selected,
  onSelect,
  onBuy,
  compact = false,
  showDetails = true,
  addonIds,
  onToggleAddon,
}: {
  selected: Variant;
  onSelect: (v: Variant) => void;
  onBuy: () => void;
  compact?: boolean;
  showDetails?: boolean;
  addonIds: string[];
  onToggleAddon: (id: string) => void;
}) {
  const { total, installmentValue } = variantTotals(selected);
  const toggleAddon = onToggleAddon;
  const { showAddons, buyLabel, addons: catalog = addonCatalog } = useOffer();

  const extra = addonsTotal(addonIds, catalog);
  const grandTotal = total + (selected.shipping ?? 0) + extra;
  const originalTotal =
    (selected.compareAt ?? total + (selected.shipping ?? 0)) +
    addonsCompareAtTotal(addonIds, catalog);
  return (
    <div id="comprar" className="scroll-mt-28 flex flex-col gap-6">
      <div className="overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7">
        {!compact && (
          <p className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              1
            </span>
            Escolha seu kit
          </p>
        )}

        <ProductSelector selected={selected} onSelect={onSelect} />

        <motion.div
          key={`${selected.id}-${addonIds.join()}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6 border-t border-border pt-5"
        >
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold text-ink sm:text-base">Preço total:</span>
            <span className="flex min-w-0 items-baseline justify-end gap-2">
              {originalTotal > grandTotal && (
                <span className="whitespace-nowrap text-[13px] text-muted-foreground sm:text-sm">
                  De <span className="line-through">{brl(originalTotal)}</span>
                </span>
              )}
              <span className="text-xl font-bold leading-none text-ink sm:text-2xl">
                {brl(grandTotal)}
              </span>
            </span>
          </div>
          <BuyButton
            size="md"
            className="mt-4 w-full px-5 text-sm uppercase tracking-normal sm:text-base"
            onClick={onBuy}
          >
            {buyLabel ?? "Quero meu NutraHelp"}
          </BuyButton>
        </motion.div>

        <div className="mt-5 flex flex-nowrap items-center justify-center gap-x-3 sm:gap-x-6">
          {seals.map((s) => (
            <span
              key={s.label}
              className="inline-flex min-w-0 items-center gap-1 whitespace-nowrap text-[9px] uppercase tracking-[0.06em] text-muted-foreground sm:gap-2 sm:text-[11px] sm:tracking-[0.12em]"
            >
              <s.icon size={14} strokeWidth={1.4} className="size-3 shrink-0 text-primary sm:size-[14px]" />
              {s.label}
            </span>
          ))}
        </div>

        {showAddons && <KitBooster selectedIds={addonIds} onToggle={toggleAddon} />}

      </div>

      {!compact && (
        <div className="px-5 sm:px-7">
          <ProductVideoFeedback
            onBuy={onBuy}
            showDetails={showDetails}
            variant={selected.id.startsWith("pata-") ? "pata" : selected.id.startsWith("boca-") ? "boca" : selected.id.startsWith("bf-duo-") ? "bf-duo" : "default"}
            kitCta={selected.id.startsWith("bf-") ? "QUERO MEU KIT BLACK FRIDAY" : undefined}
          />
        </div>
      )}
    </div>
  );
}
