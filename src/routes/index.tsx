import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Truck, CreditCard, Star, ChevronLeft, ChevronRight, ShoppingCart, Check, Stethoscope, Leaf, ShieldCheck } from "lucide-react";
import petHelpLogo from "@/assets/pethelp-logo.png.asset.json";
import nutraFoto from "@/assets/nutrahelp-foto.png.asset.json";
import pataFoto from "@/assets/patahelp-foto.png.asset.json";
import bocaFoto from "@/assets/bocahelp-foto.png.asset.json";
import bocaBanner from "@/assets/bocahelp-destaque-home.jpeg.asset.json";
import bfBannerDesktop from "@/assets/black-friday-destaque-home-desktop.png.asset.json";
import bfBannerMobile from "@/assets/black-friday-destaque-home-mobile.png.asset.json";
import nutraThumb from "@/assets/nutrahelp-pote-thumb.png.asset.json";
import pataThumb from "@/assets/patahelp-lata-thumb.png.asset.json";
import bocaThumb from "@/assets/bocahelp-cutout.png.asset.json";
import nutraWordmark from "@/assets/nutrahelp-wordmark.png.asset.json";
import bocaWordmark from "@/assets/bocahelp-wordmark.png.asset.json";
import pataWordmark from "@/assets/patahelp-wordmark.png.asset.json";
import sintoma1 from "@/assets/sintoma-1-nova.jpg.asset.json";
import sintoma3 from "@/assets/sintoma-3-sofa.jpg.asset.json";
import sintoma5 from "@/assets/sintoma-5-feridas.png.asset.json";
import sinalHalito from "@/assets/sinal-mau-halito-v4.png.asset.json";
import sinalPatas from "@/assets/sinal-patas-ressecadas-v4.webp.asset.json";
import sinalLambe from "@/assets/sinal-lambe-pata.png.asset.json";
import sintoma6 from "@/assets/sintoma-6-scooting.jpg.asset.json";
import vetFoto from "@/assets/vet-rivaldo-nova.png.asset.json";
import sobreFoto from "@/assets/sobre-produtos-laranja-v3.png.asset.json";
import { HomeHeader } from "@/components/home/HomeHeader";
import { KitCompleteBanner } from "@/components/home/KitCompleteBanner";
import { Footer } from "@/components/Footer";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { ShoppableVideos } from "@/components/home/ShoppableVideos";
import { HomeBeforeAfter } from "@/components/home/HomeBeforeAfter";
import { blackFridayVariants } from "@/lib/product";

const title = "PetHelp | Loja oficial de suplementos para cães";
const description = "NutraHelp, PataHelp e BocaHelp: cuidado para a pele, as patinhas e a boca do seu pet. Compre na loja oficial PetHelp.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: HomeStore,
});

type Product = { id: string; name: string; headline: string; text: string; bullets: string[]; price: number; image: string; tone: string; page?: "/pele" | "/pata" | "/boca"; banner?: string; logo?: string; logoSize?: number };

// Verde exato do fundo da arte do BocaHelp: usada para preencher as sobras do quadro sem emenda.
const BANNER_TEAL = "#22B6B6";

const products: Product[] = [
  { id: "nutrahelp", name: "NutraHelp", headline: "Pele forte, pelo bonito e zero coceira.", text: "Fortalece a imunidade, reduz coceiras e cuida do seu pet por dentro.", bullets: ["Reduz coceira e alergias", "Fecha falhas no pelo", "Fortalece a imunidade", "44 nutrientes em um pote"], price: 139, image: nutraFoto.url, tone: "bg-primary text-primary-foreground", page: "/pele", logo: nutraWordmark.url, logoSize: 54 },
  { id: "bocahelp", name: "BocaHelp", headline: "Boca cheirosa, dentes limpinhos e zero esforço.", text: "Reduz o mau hálito e o tártaro sem precisar escovar os dentes.", bullets: ["Acaba com o cheiro na boca", "Ajuda a controlar o tártaro", "Combate bactérias bucais", "É só colocar na água"], price: 49.9, image: bocaFoto.url, tone: "bg-secondary text-secondary-foreground", page: "/boca", banner: bocaBanner.url, logo: bocaWordmark.url },
  { id: "patahelp", name: "PataHelp", headline: "Patinhas macias, focinho protegido.", text: "Hidrata, acalma e protege patas, focinho e pele com ingredientes naturais.", bullets: ["Reduz lambeduras", "Trata ressecamento e rachaduras", "Alivia irritações", "Cria barreira protetora"], price: 29.9, image: pataFoto.url, tone: "bg-gift text-gift-foreground", page: "/pata", logo: pataWordmark.url },
];

// Banner da Black Friday abre o carrossel: arte própria para celular e computador, exibida inteira (sem recorte).
const heroBanner = {
  id: "black-friday",
  name: "Black Friday",
  alt: "Black Friday PetHelp: começou a Black de verdade, até 67% de desconto. Garanta seu kit",
  desktop: bfBannerDesktop.url,
  mobile: bfBannerMobile.url,
};

type HeroSlide = { kind: "banner" } | { kind: "product"; product: Product };
const heroSlides: HeroSlide[] = [{ kind: "banner" }, ...products.map((product) => ({ kind: "product" as const, product }))];

// Ordem dos cards em "Campeões de venda": BocaHelp à esquerda, NutraHelp no meio, PataHelp à direita.
const CARDS_ORDER = ["bocahelp", "nutrahelp", "patahelp"];
const campeoesProducts = [...products].sort(
  (a, b) => CARDS_ORDER.indexOf(a.id) - CARDS_ORDER.indexOf(b.id),
);

// Conteúdo dos cards de produto: tarja, peso, subtítulo, benefícios e cores de cada marca.
type CardSpec = { tag: string; weight: string; subtitle: string; perks: string[]; accent: string; tagBg: string; tint: string; thumb: string; featured?: boolean };
const cardSpecs: Record<string, CardSpec> = {
  bocahelp: { tag: "Sem escovar", weight: "250 ml", subtitle: "Solução para higiene bucal · cães e gatos", perks: ["Reduz o mau hálito", "Previne e combate o tártaro", "É só diluir na água"], accent: "text-boca", tagBg: "bg-boca text-boca-foreground", tint: "bg-boca/10", thumb: bocaThumb.url },
  nutrahelp: { tag: "Mais vendido", weight: "150 g", subtitle: "Suplemento 8 em 1 · 44 nutrientes", perks: ["Menos coceira e queda de pelo", "Pele e pelo mais fortes", "Intestino equilibrado"], accent: "text-primary", tagBg: "bg-primary text-primary-foreground", tint: "bg-primary/10", thumb: nutraThumb.url, featured: true },
  patahelp: { tag: "100% natural", weight: "40 g", subtitle: "Balm 3 em 1 · patas, focinho e pele", perks: ["Alívio na pata lambida", "Combate ressecamento e rachaduras", "Lambível e atóxico"], accent: "text-pata", tagBg: "bg-pata text-pata-foreground", tint: "bg-pata/10", thumb: pataThumb.url },
};

const challenges = [
  { img: sintoma1.url, label: "Coceira sem parar" },
  { img: sintoma3.url, label: "Queda de pelo e falhas" },
  { img: sintoma5.url, label: "Feridas e irritações" },
  { img: sinalLambe.url, label: "Lambe as patas" },
  { img: sinalPatas.url, label: "Patas ressecadas" },
  { img: sinalHalito.url, label: "Mau hálito e tártaro" },
  { img: sintoma6.url, label: "Vive se esfregando" },
];

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const parcela = (v: number, n = 6) => `${n}x ${brl(v / n)}`;
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return <span className="flex text-gift">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`${className} fill-current`} />)}</span>;
}

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: React.ReactNode }) {
  return (
    <div className="text-center">
      {eyebrow && <p className="eyebrow text-primary!">{eyebrow}</p>}
      <h2 className={`${eyebrow ? "mt-3 " : ""}font-display text-3xl leading-tight text-ink md:text-5xl`}>{children}</h2>
    </div>
  );
}

function HeroCarousel() {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const hover = useRef(false);
  useEffect(() => {
    const t = setInterval(() => { if (!hover.current && !document.hidden) setI((v) => (v + 1) % heroSlides.length); }, 8000);
    return () => clearInterval(t);
  }, []);
  const go = (d: number) => setI((v) => (v + d + heroSlides.length) % heroSlides.length);
  return (
    <section aria-label="Produtos em destaque" className="relative overflow-clip touch-pan-y" onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}
      onTouchStart={(e) => (touch.current = e.touches[0]!.clientX)} onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0]!.clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null; }}>
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {heroSlides.map((s) => (
          <div key={s.kind === "banner" ? heroBanner.id : s.product.id}
            className={`flex w-full shrink-0 items-center justify-center ${s.kind === "banner" ? "bg-black" : s.product.banner ? "" : s.product.tone}`}
            style={s.kind === "product" && s.product.banner ? { backgroundColor: BANNER_TEAL } : undefined}>
            {s.kind === "banner" ? (
              <Link to="/black-friday" aria-label="Ver ofertas da Black Friday" className="block w-full">
                <img src={heroBanner.mobile} alt={heroBanner.alt} className="block aspect-[1080/1495] w-full object-cover md:hidden" loading="eager" />
                <img src={heroBanner.desktop} alt="" aria-hidden="true" className="hidden aspect-[1920/976] w-full object-cover md:block" loading="eager" />
              </Link>
            ) : s.product.banner ? (
              <Link to="/boca" aria-label="Ver BocaHelp" className="block w-full">
                <img src={s.product.banner} alt="BocaHelp: boca cheirosa, dentes limpinhos e zero esforço" className="block aspect-[900/762] w-full object-cover object-left md:hidden" loading="lazy" />
                <img src={s.product.banner} alt="" aria-hidden="true" className="hidden max-h-[760px] w-full object-cover md:block" loading="lazy" />
              </Link>
            ) : (
              <div className="container-x grid w-full items-center gap-8 py-10 md:grid-cols-[1.1fr_1fr_0.9fr] md:py-16">
                <div>
                  <p className="font-display text-5xl md:text-7xl">{s.product.name}</p>
                  <h1 className="mt-4 max-w-md font-display text-2xl leading-snug md:text-3xl">{s.product.headline}</h1>
                  {s.product.page
                    ? <Link to={s.product.page} className="mt-7 inline-block rounded-full bg-ink px-8 py-4 font-bold uppercase text-background hover:opacity-90">Ajude seu pet agora</Link>
                    : <button onClick={() => goTo("campeoes")} className="mt-7 rounded-full bg-ink px-8 py-4 font-bold uppercase text-background hover:opacity-90">Ajude seu pet agora</button>}
                </div>
                <img src={s.product.image} alt={s.product.name} className="mx-auto max-h-[220px] w-auto object-contain md:max-h-[470px]" />
                <ul className="hidden space-y-4 md:block">
                  {s.product.bullets.map((b) => <li key={b} className="flex items-center gap-3 font-bold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-background/25"><Check className="h-4 w-4" /></span>{b}</li>)}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((s, n) => <button key={s.kind === "banner" ? heroBanner.id : s.product.id} aria-label={`Ver ${s.kind === "banner" ? "ofertas da Black Friday" : s.product.name}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${heroSlides[i]?.kind === "banner" ? "bg-background" : "bg-ink"} ${n === i ? "w-8" : "w-2 opacity-40"}`} />)}
      </div>
    </section>
  );
}

function ChallengesCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const base = el.getBoundingClientRect().left - el.scrollLeft;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((node, n) => {
      const d = Math.abs((node as HTMLElement).getBoundingClientRect().left - base - el.scrollLeft);
      if (d < dist) { dist = d; best = n; }
    });
    setIndex(best);
  };
  return (
    <section className="py-14">
      <div className="container-x"><SectionTitle>Desafios de saúde</SectionTitle></div>
      <div ref={ref} onScroll={onScroll} className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] md:px-10">
        {challenges.map((c) => (
          <article key={c.label} className="relative w-[46%] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-[30%] lg:w-[18%]">
            <img src={c.img} alt={c.label} className="aspect-[3/4] w-full object-cover" loading="lazy" draggable={false} />
            <div className="absolute inset-x-0 bottom-0 flex min-h-[17%] items-center justify-center bg-background/85 px-3 py-2.5 backdrop-blur-md">
              <p className="text-center font-bold text-ink">{c.label}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-5 flex max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <p className="text-xs text-muted-foreground" aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</p>
        <div className="flex gap-3">
          <button aria-label="Anterior" onClick={() => scroll(-1)} className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ChevronLeft /></button>
          <button aria-label="Próximo" onClick={() => scroll(1)} className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}

function HomeStore() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex h-[42px] items-center justify-center gap-6 overflow-hidden whitespace-nowrap bg-primary px-4 font-body text-[12px] text-primary-foreground sm:gap-10 sm:text-[13px]">
        <span className="flex items-center gap-2"><Truck className="h-[17px] w-[17px]" /><span><strong className="font-extrabold">Frete grátis</strong> nos combos</span></span>
        <span className="hidden items-center gap-2 sm:flex"><ShieldCheck className="h-[17px] w-[17px]" /><span>Garantia de <strong className="font-extrabold">60 dias</strong></span></span>
        <span className="hidden items-center gap-2 md:flex"><CreditCard className="h-[17px] w-[17px]" /><span>Até <strong className="font-extrabold">10x sem juros</strong></span></span>
      </div>
      <HomeHeader goTo={goTo} />

      <main>
        <HeroCarousel />
        <MarqueeStrip items={["Desenvolvidos por veterinários", "+150 mil pets transformados", "Fórmulas seguras e naturais", "Registrado no MAPA", "Garantia de 60 dias"]} />

        <section id="campeoes" className="container-x scroll-mt-28 py-14">
          <SectionTitle>Campeões de venda</SectionTitle>
          <div className="mt-10 grid items-start gap-5 md:grid-cols-3">
            {campeoesProducts.map((p) => {
              const spec = cardSpecs[p.id]!;
              return (
                <article key={p.id} className={`flex flex-col overflow-hidden rounded-[20px] bg-card ${spec.featured ? "border-2 border-primary shadow-[0_12px_30px_rgba(255,106,27,0.16)]" : "border border-border"}`}>
                  <div className={`relative flex h-[230px] items-center justify-center ${spec.tint}`}>
                    <span className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.08em] ${spec.tagBg}`}>{spec.tag}</span>
                    <span className={`absolute right-3.5 top-3.5 rounded-full bg-card px-3 py-1.5 text-[10.5px] font-extrabold tracking-[0.06em] ${spec.accent}`}>{spec.weight}</span>
                    <img src={spec.thumb} alt={p.name} className="max-h-[196px] max-w-[76%] object-contain" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    {p.logo
                      ? <p className="flex h-9 items-center"><img src={p.logo} alt={p.name} className="w-auto object-contain" style={{ height: p.logoSize ? 34 : 30 }} loading="lazy" /></p>
                      : <p className={`font-display text-[27px] leading-none ${spec.accent}`}>{p.name}</p>}
                    <p className="mb-2.5 mt-1 text-[13px] text-muted-foreground">{spec.subtitle}</p>
                    <div className="mb-3.5 flex items-center gap-1.5">
                      <Stars className="h-3.5 w-3.5" />
                      <span className="text-[13px] font-bold text-ink">4,8</span>
                      <span className="text-[13px] text-muted-foreground">· 1522 avaliações</span>
                    </div>
                    <div className="mb-4 flex flex-col gap-1.5">
                      {spec.perks.map((perk) => (
                        <span key={perk} className="flex items-start gap-2 text-sm leading-snug text-ink">
                          <Check className={`mt-0.5 h-[15px] w-[15px] shrink-0 ${spec.accent}`} strokeWidth={3.4} />{perk}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto border-t border-border pt-3.5">
                      <span className="mb-1 inline-block rounded-full bg-success-soft px-2.5 py-1 text-[10.5px] font-extrabold tracking-[0.06em] text-success">FRETE GRÁTIS</span>
                      <p className="font-display text-3xl leading-none text-terracotta">{parcela(p.price)}</p>
                      <p className="mb-3.5 mt-1 text-[13px] text-muted-foreground">ou <strong className="font-bold text-ink">{brl(p.price)}</strong> à vista</p>
                      {p.page
                        ? <Link to={p.page} className="flex h-[50px] items-center justify-center gap-2 rounded-full bg-primary text-sm font-extrabold uppercase tracking-[0.04em] text-primary-foreground hover:opacity-90">Comprar agora <ShoppingCart className="h-[17px] w-[17px]" /></Link>
                        : <span className="flex h-[50px] items-center justify-center rounded-full border border-border text-sm font-extrabold uppercase tracking-[0.04em] text-muted-foreground">Página em breve</span>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <ChallengesCarousel />

        <section id="depoimentos" className="scroll-mt-28 pt-14">
          <div className="container-x text-center">
            <p className="eyebrow text-primary!">Depoimentos</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">Tutores que já passaram por isso</h2>
          </div>
          <div className="paw-band mt-8 bg-primary py-7 md:py-9">
            <ShoppableVideos onBuy={() => goTo("combos")} />
          </div>
        </section>

        <HomeBeforeAfter />

        <KitCompleteBanner />

        <section id="combos" className="container-x scroll-mt-28 py-14">
          <SectionTitle eyebrow="Economize">Combos para economizar</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blackFridayVariants.map((v) => {
              const total = v.total ?? v.unitPrice * v.units;
              const off = v.compareAt ? Math.round((1 - total / v.compareAt) * 100) : 0;
              return (
                <article key={v.id} className={`relative flex flex-col rounded-3xl bg-card p-5 shadow-sm ${v.badge ? "ring-2 ring-primary" : ""}`}>
                  {off > 0 && <span className="absolute left-5 top-5 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">{off}% OFF</span>}
                  <img src={v.image} alt={v.label} className="aspect-square w-full rounded-2xl object-cover" loading="lazy" />
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Stars className="h-3.5 w-3.5" />{v.badge ?? "Combo"}</div>
                  <h3 className="mt-1 font-display text-2xl text-ink">{v.label}</h3>
                  <p className="whitespace-pre-line text-sm text-muted-foreground">{v.detail}</p>
                  <p className="mt-3 text-2xl font-bold text-primary">{parcela(total, v.installments ?? 6)}</p>
                  <p className="text-xs text-muted-foreground">{v.compareAt && <span className="line-through">{brl(v.compareAt)}</span>} {brl(total)} à vista</p>
                  <Link to="/black-friday" className="mt-5 rounded-full bg-primary py-3 text-center text-sm font-bold uppercase text-primary-foreground hover:opacity-90">Comprar agora</Link>
                </article>
              );
            })}
          </div>
        </section>

        <section id="especialistas" className="container-x grid scroll-mt-28 items-center gap-10 py-14 md:grid-cols-2">
          <img src={vetFoto.url} alt="Dr. Rivaldo Júnior, médico veterinário" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
          <div>
            <p className="eyebrow text-primary!">Indicação</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">Recomendado por <span className="text-primary">especialistas</span></h2>
            <p className="mt-5 text-lg text-muted-foreground">Nossas fórmulas são indicadas por médicos veterinários para quem quer cuidar da coceira, das patinhas e da boca do pet todos os dias, de um jeito simples.</p>
            <p className="mt-3 text-sm font-bold text-ink">Dra. Ialy Raissa · CRMV-PE 5655 &nbsp;|&nbsp; Dr. Rivaldo Júnior · CRMV-PE 5731</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[[Stethoscope, "Veterinários"], [Leaf, "Zootecnistas"], [ShieldCheck, "Registrado no MAPA"]].map(([Icon, l]) => {
                const I = Icon as typeof Leaf;
                return <span key={l as string} className="flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-xs font-bold uppercase text-primary"><I className="h-4 w-4" />{l as string}</span>;
              })}
            </div>
          </div>
        </section>

        <section id="sobre" className="scroll-mt-28 bg-ink text-background">
          <div
            className="relative bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${sobreFoto.url})` }}
          >
            <div className="min-h-[420px] bg-gradient-to-b from-[#FBF3EC] via-[#FBF3EC]/90 to-transparent p-8 md:min-h-[560px] md:bg-none md:p-14">
              <div className="max-w-xl text-ink">
                <p className="eyebrow text-primary!">Quem somos</p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl">Sobre nós</h2>
                <div className="mt-6 space-y-4 text-lg text-ink/80">
                  <p>Não somos apenas uma marca de suplementos, <strong className="text-primary">somos uma missão em forma de cuidado</strong>, criada para prolongar a vida, o conforto e a saúde dos pets que fazem parte da sua família.</p>
                  <p>Nossos produtos são desenvolvidos por <strong className="text-primary">veterinários e especialistas em nutrição animal</strong>, com fórmulas completas, seguras e comprovadas, que unem o poder da ciência, da natureza e da inovação.</p>
                  <p>Por isso, cada produto PetHelp nasceu para <strong className="text-primary">devolver aos pets o amor que eles nos dão todos os dias.</strong></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-x py-14">
          <div className="rounded-[2rem] bg-primary p-8 text-center text-primary-foreground md:p-14">
            <h2 className="font-display text-3xl md:text-5xl">Descubra o cuidado que seu pet precisa</h2>
            <p className="mt-3 text-lg">Faça o teste e ganhe um presente exclusivo!</p>
            <button onClick={() => goTo("campeoes")} className="mt-7 rounded-full bg-background px-8 py-4 font-bold uppercase text-primary hover:opacity-90">Começar meu quiz</button>
            <p className="mt-3 text-xs opacity-80">Quiz em breve</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
