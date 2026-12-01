import { Droplets, Leaf, ShieldCheck } from "lucide-react";
import { LazyLoopVideo } from "@/components/LazyLoopVideo";
import { BocaContactPanel } from "@/components/BocaContact";
import bocaMp4 from "@/assets/produto-boca-v2.mp4.asset.json";
import bocaWebm from "@/assets/produto-boca-v2.webm.asset.json";
import bocaPoster from "@/assets/produto-boca-v2-poster.jpg.asset.json";
import sinalHalito from "@/assets/sinal-mau-halito-v4.png.asset.json";
import sinalTartaro from "@/assets/sinal-tartaro-dentes-v3.jpg.asset.json";

const signs = [
  { title: "Mau hálito", text: "O cheirinho na boca aparece quando ele chega perto. Até aquele carinho no rosto fica diferente.", image: sinalHalito.url },
  { title: "Tártaro nos dentes", text: "Você percebe uma camada amarelada ou escura junto à gengiva. Com o tempo, ela vai ficando mais evidente.", image: sinalTartaro.url },
  { title: "Dentes amarelados", text: "Os dentes já não parecem tão limpos como antes. O cuidado com a boca começa a fazer falta." },
  { title: "Gengiva vermelha", text: "A região ao redor dos dentes parece mais sensível. Se houver sangramento ou dor, é hora de procurar o veterinário." },
  { title: "Resistência à escovação", text: "Ele vira o rosto, fecha a boca e foge da escova. O que era para ser cuidado vira uma batalha." },
  { title: "Higiene que não vira rotina", text: "Entre trabalho, passeios e alimentação, escovar todos os dias acaba ficando para depois." },
];

export function BocaSignsSection() {
  return (
    <section className="bg-background py-10 md:py-12">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary!">Indicação</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">Reconhece algum desses sinais?</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {signs.map((sign) => (
            <article key={sign.title} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
              {sign.image ? <img src={sign.image} alt={sign.title} loading="lazy" className="aspect-4/3 w-full object-cover" /> : <div aria-hidden="true" className="aspect-4/3 w-full bg-muted" />}
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h3 className="text-[20px] font-bold leading-snug text-primary">{sign.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{sign.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export const bocaBenefits = {
  lead: "Foi escova que ele não aceita, pasta que ficou esquecida e petisco que não virou rotina.",
  emphasis: "Cuidar da boca não precisa virar uma briga.",
  body: " Você quer fazer carinho sem aquele cheiro forte e cuidar dos dentes sem segurar o focinho à força. O BocaHelp entra no bebedouro e simplifica esse cuidado. ",
  closing: "Um hábito simples, todos os dias.",
  cardsTitle: "É isso que muda com o BocaHelp",
  benefits: [
    { title: "Hálito mais fresco", text: "Ajuda a reduzir o mau hálito para deixar o carinho de pertinho mais gostoso." },
    { title: "Cuidado com o tártaro", text: "Ajuda a controlar a formação de tártaro com o uso diário." },
    { title: "Sem briga com a escova", text: "É só diluir na água, sem precisar abrir a boca do pet para aplicar." },
    { title: "Rotina mais simples", text: "O cuidado bucal acompanha um hábito que ele já tem: beber água." },
  ],
};

export function BocaFormulaSection() {
  const actives = [
    { icon: ShieldCheck, name: "Clorexidina", text: "Presente na fórmula para apoiar a higiene da boca." },
    { icon: Leaf, name: "Extrato de menta", text: "Parte da combinação para o cuidado com o hálito." },
    { icon: Droplets, name: "Aloe vera", text: "Completa a fórmula de cuidado bucal diário." },
  ];
  return (
    <section className="section bg-background-secondary">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-primary!">A fórmula</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">O cuidado começa na boca</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Uma solução de higiene bucal para cães e gatos, feita para entrar na rotina sem complicação.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {actives.map(({ icon: Icon, name, text }) => (
            <article key={name} className="rounded-xl border border-border bg-card p-6">
              <Icon className="mb-4 size-8 text-boca" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display text-2xl text-ink">{name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">Tártaro acumulado, sangramento ou dor precisam de avaliação veterinária. O cuidado diário não substitui a limpeza profissional quando indicada.</p>
      </div>
    </section>
  );
}

export function BocaUsageSection() {
  const steps = [
    { n: "01", title: "Coloque água limpa", text: "Lave o bebedouro e encha com água fresca." },
    { n: "02", title: "Dilua o BocaHelp", text: "10 ml para cada 1 litro de água. Para 500 ml, use 5 ml." },
    { n: "03", title: "Renove todos os dias", text: "Troque a solução a cada 24 horas, mesmo que o pet não tenha bebido tudo." },
  ];
  return (
    <section className="section bg-sand">
      <div className="container-x grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <LazyLoopVideo mp4={bocaMp4.url} webm={bocaWebm.url} poster={bocaPoster.url} label="Como diluir o BocaHelp na água" className="aspect-square w-full rounded-3xl object-cover" />
        <div>
          <p className="eyebrow text-primary!">Como usar</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink lg:text-5xl">É só colocar na água</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Sem cheiro ou sabor. Acompanha tampa dosadora e rende até 25 litros de água preparada.</p>
          <div className="mt-8 space-y-3">
            {steps.map((step) => (
              <div key={step.n} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <p className="w-9 shrink-0 font-display text-3xl leading-none text-primary">{step.n}</p>
                <div><h3 className="font-display text-xl text-ink">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BocaFinalSection() {
  return (
    <section className="section bg-background">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-primary!">Cuidado diário</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink lg:text-5xl">Carinho de pertinho.<br />Sem aquele mau hálito.</h2>
          <p className="mt-4 text-base text-muted-foreground">O próximo bebedouro pode ser o começo de uma nova rotina.</p>
        </div>
        <div className="mt-10"><BocaContactPanel final /></div>
      </div>
    </section>
  );
}