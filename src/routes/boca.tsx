import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { HeroSection } from "@/components/HeroSection";
import { LandingLayout } from "@/components/layout/LandingLayout";
import { MobileKitGallery } from "@/components/MobileKitGallery";
import { DesktopKitGallery } from "@/components/DesktopKitGallery";
import { BenefitsSection } from "@/components/BenefitsSection";
import { RoutineResultsSection } from "@/components/RoutineResultsSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { StatsBanner } from "@/components/StatsBanner";
import { VeterinaryAuthoritySection } from "@/components/VeterinaryAuthoritySection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { FinalOffer } from "@/components/FinalOffer";
import { TrustBadgesStrip } from "@/components/TrustBadgesStrip";
import { FAQAccordion } from "@/components/FAQAccordion";
import { useCart } from "@/lib/use-cart";
import { kitFromVariant, trackViewContent } from "@/lib/tracking";
import { bocaVariants, bocaAddonCatalog } from "@/lib/product";
import { OfferProvider, type Offer } from "@/lib/offer-context";
import { BocaSignsSection, BocaFormulaSection, BocaUsageSection, bocaBenefits } from "@/components/BocaSections";
import bocaFoto from "@/assets/bocahelp-foto.png.asset.json";
import bocaFrasco from "@/assets/bocahelp-frasco.jpg.asset.json";
import bocaPoster from "@/assets/produto-boca-v2-poster.jpg.asset.json";
import bocaResultados from "@/assets/bf-gallery-resultados-boca-v3.png.asset.json";
import sinalTartaro from "@/assets/sinal-tartaro-dentes-v3.jpg.asset.json";
import bocaThumb from "@/assets/bocahelp-cutout-thumb.png.asset.json";
import pandoraAntes from "@/assets/pandora-antes.png.asset.json";
import pandoraDepois from "@/assets/pandora-depois.png.asset.json";
import bobAntes from "@/assets/bob-antes-enquadrado.png.asset.json";
import bobDepois from "@/assets/bob-depois-enquadrado.png.asset.json";

const title = "BocaHelp | Higiene bucal para cães e gatos · PetHelp";
const description = "Conheça BocaHelp da PetHelp: solução de higiene bucal 250 ml para cães e gatos. Ajuda a reduzir o mau hálito e controlar o tártaro, diluída na água.";

export const Route = createFileRoute("/boca")({
  head: () => ({ meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BocaPage,
});

// Mesma estrutura comercial da /pata: "3 potes" com frete grátis e "1 pote" com frete.
const offer: Offer = {
  variants: bocaVariants,
  showAddons: true,
  addons: bocaAddonCatalog,
  addonNameSizeClass: "lg:text-[14px]",
  buyLabel: "Quero meu BocaHelp",
};

const shots = [
  { src: bocaFoto.url, alt: "BocaHelp, higiene bucal 3 em 1 para cães e gatos", ratio: 1 },
  { src: bocaFrasco.url, alt: "Frasco BocaHelp de 250 ml", ratio: 1 },
  { src: bocaPoster.url, alt: "Aplicação do BocaHelp na água do bebedouro", ratio: 1 },
  { src: sinalTartaro.url, alt: "Tártaro nos dentes do pet", ratio: 1 },
  { src: bocaResultados.url, alt: "Antes e depois do BocaHelp: relato da tutora do Spike", ratio: 1 },
];

const faqs = [
  { q: "O que é o BocaHelp?", a: "Uma solução de higiene bucal 3 em 1, em frasco de 250 ml, para o cuidado diário do hálito e dos dentes de cães e gatos." },
  { q: "Serve para cães e gatos?", a: "Sim, para cães e gatos a partir de 3 meses. Se o seu pet tem alguma condição de saúde, consulte o médico veterinário antes do uso." },
  { q: "Como diluir na água?", a: "Adicione 10 ml para cada 1 litro de água. Se o bebedouro tiver 500 ml, use 5 ml. O frasco acompanha tampa dosadora." },
  { q: "Preciso trocar a água todos os dias?", a: "Sim. Troque a solução a cada 24 horas, mesmo que o pet não tenha bebido tudo, e mantenha o bebedouro limpo." },
  { q: "Tem cheiro ou sabor?", a: "O BocaHelp não tem cheiro ou sabor, para entrar na água sem mudar esse hábito do pet." },
  { q: "Quanto rende um frasco?", a: "O frasco de 250 ml rende até 25 litros de água preparada na diluição de 10 ml por litro. A duração depende de quanto de água você prepara por dia." },
  { q: "Substitui a limpeza no veterinário?", a: "Não. O BocaHelp apoia a higiene diária, mas tártaro acumulado, dor, sangramento e dificuldade para comer precisam de avaliação e tratamento veterinário." },
  { q: "Como funciona a garantia?", a: "Você tem 60 dias de garantia. Se o seu pet não se adaptar ou você não notar diferença, fale com a PetHelp para solicitar a devolução do valor pago." },
];

function BocaPage() {
  const cart = useCart(bocaVariants, bocaAddonCatalog);
  const { selected, setSelected, checkout, addonIds, toggleAddon } = cart;

  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    trackViewContent(kitFromVariant(selected));
  }, [selected]);

  return (
    <OfferProvider offer={offer}>
      <LandingLayout cart={cart}>
        <HeroSection
          selected={selected}
          onSelect={setSelected}
          onBuy={checkout}
          addonIds={addonIds}
          onToggleAddon={toggleAddon}
          title="BocaHelp — hálito fresco e dentes limpos, sem briga com a escova"
          eyebrow="BocaHelp · higiene bucal 3 em 1 · cães e gatos"
          intro="O cuidado com a boca pode ser simples. Dilua o BocaHelp na água do bebedouro para ajudar a reduzir o mau hálito e controlar a formação de tártaro todos os dias."
          bullets={["Ajuda a reduzir o mau hálito", "Ajuda a controlar a formação de tártaro", "É só diluir na água"]}
          gallery={<><MobileKitGallery shots={shots} /><DesktopKitGallery shots={shots} /></>}
        />
        <BocaSignsSection />
        <BenefitsSection content={bocaBenefits} />
        <div id="produtos" className="scroll-mt-20"><BocaFormulaSection /></div>
        <BocaUsageSection />
        <RoutineResultsSection content={{
          before: pandoraAntes.url, after: pandoraDepois.url,
          beforeAlt: "Dentes da Pandora antes do BocaHelp", afterAlt: "Dentes da Pandora depois do BocaHelp",
          timeline: [
            { badge: "Uso diário", label: "O hábito começa", text: "A higiene bucal entra na rotina junto com a água fresca do bebedouro." },
            { badge: "Com continuidade", label: "Observe o hálito", text: "Acompanhe o cheiro da boca e mantenha o uso conforme as orientações do rótulo." },
            { badge: "Cada pet é diferente", label: "O tempo varia", text: "A condição inicial da boca e a regularidade do cuidado influenciam o resultado. Os casos abaixo mostram experiências individuais." },
            { badge: "Manutenção", label: "Cuidado que continua", text: "Mantenha a higiene diária e as avaliações veterinárias. Dor ou sangramento não devem esperar." },
          ],
        }} />
        <div>
          <BeforeAfterSection onlyExtra resultStyle title="Veja os resultados" extraCases={[
            { name: "Pandora", quote: "O tártaro diminuiu e os dentes clarearam.", before: pandoraAntes.url, after: pandoraDepois.url, fullImages: true, afterLabel: "30 DIAS", productPosition: "center", product: { name: "BocaHelp", image: bocaThumb.url }, productHeight: 68 },
            { name: "Bob", quote: "A gengiva desinchou e os dentes ficaram brancos de novo.", before: bobAntes.url, after: bobDepois.url, fullImages: true, afterLabel: "90 DIAS", productPosition: "center", product: { name: "BocaHelp", image: bocaThumb.url }, productHeight: 68 },
          ]} />
        </div>
        <StatsBanner />
        <VeterinaryAuthoritySection />
        <GuaranteeSection productLabel="o BocaHelp" />
        <ReviewsCarousel />
        <FinalOffer
          selected={selected}
          onSelect={setSelected}
          addonIds={addonIds}
          onToggleAddon={toggleAddon}
          unboxed
          heading={<>Carinho de pertinho.<br />Sem aquele mau hálito.</>}
          subheading="Dilua na água do bebedouro e deixe o cuidado com a boca acontecer todos os dias."
        />
        <TrustBadgesStrip />
        <FAQAccordion items={faqs} className="pb-28 lg:pb-16" />
      </LandingLayout>
    </OfferProvider>
  );
}
