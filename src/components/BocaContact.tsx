import { useEffect, useState } from "react";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import bocaCutout from "@/assets/bocahelp-cutout.png.asset.json";

const contactUrl = "https://api.whatsapp.com/send?phone=5581999132620&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20BocaHelp.";

export function BocaContactButton({ compact = false }: { compact?: boolean }) {
  return (
    <Button asChild size={compact ? "default" : "lg"} className={compact ? "shrink-0 rounded-full" : "h-auto w-full rounded-full py-4 text-sm font-bold uppercase"}>
      <a href={contactUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" />
        {compact ? "Fale conosco" : "Quero meu BocaHelp"}
      </a>
    </Button>
  );
}

/** No commercial terms are borrowed from another product while offers await confirmation. */
export function BocaContactPanel({ final = false }: { final?: boolean }) {
  return (
    <div id={final ? "boca-contato-final" : "comprar"} className="scroll-mt-28">
      <div className={final ? "mx-auto max-w-md text-center" : "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7"}>
        {final && <img src={bocaCutout.url} alt="BocaHelp, solução de higiene bucal 250 ml" loading="lazy" className="mx-auto mb-6 h-56 w-auto object-contain" />}
        <div className="mb-5 flex items-center gap-4">
          {!final && <img src={bocaCutout.url} alt="Frasco BocaHelp" className="h-20 w-16 shrink-0 object-contain" />}
          <div className={final ? "w-full" : "min-w-0"}>
            <p className="font-display text-2xl text-ink">BocaHelp · 250 ml</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Hálito fresco, dentes limpos e cuidado diário na água.</p>
          </div>
        </div>
        <BocaContactButton />
        <p className="mt-3 text-center text-xs text-muted-foreground">Atendimento PetHelp pelo WhatsApp</p>
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
          Garantia de 60 dias
        </div>
      </div>
    </div>
  );
}

export function BocaMobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const anchor = document.getElementById("duvidas-compra");
      setVisible(Boolean(anchor && anchor.getBoundingClientRect().bottom < window.innerHeight));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-border bg-background px-3 py-3 lg:hidden">
      <img src={bocaCutout.url} alt="" className="h-11 w-11 shrink-0 object-contain" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-ink">BocaHelp</p>
        <p className="text-xs text-muted-foreground">Higiene bucal · 250 ml</p>
      </div>
      <BocaContactButton compact />
    </div>
  );
}