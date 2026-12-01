import { Reveal } from "@/components/ui/Reveal";
import guaranteeSeal from "@/assets/garantia-60-dias.png.asset.json";

export function GuaranteeSection({ tone = "brown", productLabel = "os três produtos" }: { tone?: "brown" | "yellow"; productLabel?: string }) {
  const yellow = tone === "yellow";
  return (
    <section className={`py-10 md:py-14 ${yellow ? "bf-yellow" : "bg-[#51402F]"}`}>
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-10">
            <img
              src={guaranteeSeal.url}
              alt="Selo de garantia de 60 dias — 100% dinheiro de volta"
              className="h-32 w-32 shrink-0 object-contain md:h-36 md:w-36"
            />


            <div className={`max-w-3xl text-center md:text-left ${yellow ? "text-[#3A2E22]" : "text-white"}`}>
              <h2 className="font-display text-3xl leading-tight md:text-4xl">
                Se não funcionar,{"\u00a0"}<br />
                seu dinheiro de volta
              </h2>

              <p className={`mt-4 text-sm leading-relaxed md:text-base ${yellow ? "text-[#5A4C38]" : "text-white/85"}`}>
                Você tem 60 dias para testar {productLabel}. Se o seu pet não se adaptar ou você não notar diferença nenhuma, devolvemos 100% do valor pago
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
