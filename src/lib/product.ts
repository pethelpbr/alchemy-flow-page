/**
 * Camada de dados do produto.
 *
 * Ponto único de integração futura com Shopify / Yampi:
 * basta preencher `externalId` de cada variante com o variant_id da
 * plataforma e implementar `buildCheckoutUrl` (ou trocar por uma chamada
 * ao carrinho da loja). Nenhum componente de UI precisa mudar.
 */

import kitBf1 from "@/assets/kit-bf-1-sem-fundo-v2.png.asset.json";
import kitBf2 from "@/assets/kit-bf-2-sem-fundo-v2.png.asset.json";
import pataLataImg from "@/assets/patahelp-lata.png.asset.json";
import pataTrioKitImg from "@/assets/patahelp-trio.webp.asset.json";
import kitBf3 from "@/assets/kit-bf-3-sem-fundo-v2.png.asset.json";
import bocaTrioKitImg from "@/assets/boca-trio.png.asset.json";
import bocaFrascoImg from "@/assets/bocahelp-cutout.png.asset.json";

export type Variant = {
  id: string;
  units: number;
  label: string;
  sublabel?: string;
  badge?: string;
  unitPrice: number;
  /** Preço total fixo da oferta (quando não é unitPrice * units). */
  total?: number;
  installments: number;
  /** Valor fixo da parcela (quando o parcelamento tem juros). */
  installmentValue?: number;
  /** Preço anterior exibido riscado na oferta. */
  compareAt?: number;
  /** Economia exibida no card da oferta. */
  savings?: number;
  /** Frete exibido junto ao preço (ex.: pote único). */
  shipping?: number;
  /** Linha de destaque abaixo do preço (ex.: frete grátis e economia). */
  note?: string;
  /** Valor por pote exibido abaixo do preço. */
  perPot?: number;
  /** Oculta a linha de parcelamento abaixo do preço. */
  hideInstallments?: boolean;
  /** URL de checkout externo para a variante (quando já existe link pronto). */
  checkoutUrl?: string;
  /** Linha abaixo do nome (substitui o "por pote" padrão). */
  detail?: string;
  /** Etiqueta extra (substitui "Brinde"). */
  tag?: string;
  /** Força frete grátis (padrão: kits com mais de 1 pote). */
  freeShipping?: boolean;
  /** Foto completa do kit para o card da oferta final (quando a variante tem composição própria). */
  image?: string;
  /** ID da variante na Shopify/Yampi (preencher na integração). */
  externalId: string | null;
};

export const BRAND = "Nutraflow";
export const PRODUCT_NAME = "Daily Greens";

export const variants: [Variant, ...Variant[]] = [
  {
    id: "1-un",
    units: 1,
    label: "1 pote",
    sublabel: "1 mês de cuidado",
    unitPrice: 139,
    installments: 6,
    installmentValue: 24.82,
    shipping: 9.9,
    externalId: null,
    checkoutUrl: "https://seguro.pethelpoficial.com.br/r/DFGJ3DQ0P9",
  },
  {
    id: "2-un",
    units: 2,
    label: "2 potes",
    sublabel: "2 meses de cuidado",
    badge: "Maior economia",
    unitPrice: 99.5,
    total: 199,
    installments: 9,
    installmentValue: 33.17,
    compareAt: 297.8,
    savings: 98,
    note: "Frete grátis · economize R$ 98",
    perPot: 99.5,
    externalId: null,
    checkoutUrl: "https://seguro.pethelpoficial.com.br/r/CZWG2GDYLT",
  },
  {
    id: "3-un-brinde",
    units: 3,
    label: "3 potes",
    sublabel: "+ PataHelp de brinde",
    badge: "Mais vendido",
    unitPrice: 89.7,
    total: 269,
    installments: 10,
    installmentValue: 26.9,
    compareAt: 546.5,
    savings: 277,
    note: "Frete grátis · economize R$ 277",
    perPot: 89.66,
    externalId: null,
    checkoutUrl: "https://seguro.pethelpoficial.com.br/r/6HTGX082TZ",
  },
];

export const brl = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export type Addon = {
  id: string;
  name: string;
  price: number;
  /** Preço original exibido riscado no card do adicional. */
  compareAt?: number;
  image: string;
};

/** Produtos complementares exibidos no bloco "Turbine seu kit". */
export const addonCatalog: Omit<Addon, "image">[] = [
  { id: "collagen", name: "Contra mau hálito e tártaro", price: 49.9, compareAt: 89.9 },
  { id: "vitc", name: "Protege patas, focinho e pele", price: 29.9, compareAt: 59.9 },
];

/**
 * Adicionais do bloco "Complete o cuidado" na página /pata: BocaHelp + NutraHelp.
 * O NutraHelp sai de R$ 139,00 por R$ 79,90 (economia de R$ 59,10).
 */
export const pataAddonCatalog: Omit<Addon, "image">[] = [
  { id: "nutra", name: "Cuida da pele, pelos e intestino", price: 79.9, compareAt: 139 },
  { id: "collagen", name: "Contra mau hálito e tártaro", price: 49.9, compareAt: 89.9 },
];

/** Adicionais do bloco "Complete o cuidado" na página /boca: NutraHelp + PataHelp. */
export const bocaAddonCatalog: Omit<Addon, "image">[] = [
  { id: "nutra", name: "Cuida da pele, pelos e intestino", price: 79.9, compareAt: 139 },
  { id: "vitc", name: "Protege patas, focinho e pele", price: 29.9, compareAt: 59.9 },
];

/** Economia exibida no card do adicional. */
export function addonSavings(addon: Addon) {
  if (addon.compareAt == null) return 0;
  return Math.round((addon.compareAt - addon.price) * 100) / 100;
}

/** Soma dos adicionais selecionados no bloco "Turbine seu kit". */
export function addonsTotal(
  selectedIds: string[],
  catalog: Omit<Addon, "image">[] = addonCatalog,
) {
  return catalog
    .filter((a) => selectedIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
}

/** Soma dos preços originais (riscados) dos adicionais selecionados. */
export function addonsCompareAtTotal(
  selectedIds: string[],
  catalog: Omit<Addon, "image">[] = addonCatalog,
) {
  return catalog
    .filter((a) => selectedIds.includes(a.id))
    .reduce((sum, a) => sum + (a.compareAt ?? a.price), 0);
}

export function variantTotals(variant: Variant) {
  const total = variant.total ?? variant.unitPrice * variant.units;
  const installmentValue = variant.installmentValue ?? total / variant.installments;
  return { total, installmentValue };
}

/**
 * Kits que têm foto, nome e ordem comerciais próprios (páginas /pata e /boca),
 * em vez de seguirem a montagem padrão do NutraHelp.
 */
const OWN_KIT_PREFIXES = ["pata-", "boca-"];

export function isOwnKit(id: string) {
  return OWN_KIT_PREFIXES.some((prefix) => id.startsWith(prefix));
}

/** Kits exibidos na ordem comercial definida, sem reordenar pelo número de potes. */
export function keepsCommercialOrder(variants: Variant[]) {
  const first = variants[0];
  return !!first && isOwnKit(first.id);
}

/** Presentation-only comparisons for the commercial kits, based on their single-pot offer. */
export function kitSelectorPricing(variant: Variant, offers: Variant[]) {
  const prefix = OWN_KIT_PREFIXES.find((p) => variant.id.startsWith(p));
  if (!prefix) return null;
  const single = offers.find((offer) => offer.id === `${prefix}1`);
  // O pote único não tem linha "por pote": mostra o preço com frete, como na /pele.
  if (!single || variant.units === 1) return null;
  const total = variantTotals(variant).total;
  const compareAt = single.unitPrice * variant.units;
  return {
    perPot: total / variant.units,
    compareAt: compareAt > total ? compareAt : undefined,
    savings: compareAt > total ? Math.round((compareAt - total) * 100) / 100 : undefined,
  };
}

/** URL de checkout da variante (checkout pronto vence; substituir na integração). */
export function buildCheckoutUrl(variant: Variant) {
  if (variant.checkoutUrl) return variant.checkoutUrl;
  return variant.externalId ? `/checkout?variant=${variant.externalId}` : "#comprar";
}

/** Kits da Black Friday: NutraHelp + PataHelp + BocaHelp. */
export const blackFridayVariants: [Variant, ...Variant[]] = [
  { id: "bf-1", units: 1, label: "1 NutraHelp", detail: "+ 1 PataHelp\n+ 1 BocaHelp", freeShipping: true, unitPrice: 159.9, total: 159.9, compareAt: 348.5, savings: 188.6, installments: 7, externalId: null, image: kitBf1.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/AZ2WG32KDI" },
  { id: "bf-2", units: 2, label: "2 NutraHelps", detail: "+ 1 PataHelp\n+ 1 BocaHelp", freeShipping: true, unitPrice: 98.5, total: 197, compareAt: 497.4, savings: 300.4, installments: 8, externalId: null, image: kitBf2.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/34LLBM8TUX" },
  { id: "bf-3", units: 3, label: "3 NutraHelps", detail: "+ 2 PataHelps\n+ 1 BocaHelp", freeShipping: true, badge: "Mais vendido", unitPrice: 82.33, total: 247, compareAt: 746.1, savings: 499.1, installments: 10, externalId: null, image: kitBf3.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/QFWI9P4574" },
];

/** Kits da Black Friday (NutraHelp + PataHelp, sem BocaHelp). */
export const blackFridayDuoVariants: [Variant, ...Variant[]] = [
  { id: "bf-duo-1", units: 1, label: "1 NutraHelp", detail: "+ 1 PataHelp", freeShipping: true, unitPrice: 159.9, total: 159.9, compareAt: 348.5, savings: 188.6, installments: 7, externalId: null, image: kitBf1.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/AZ2WG32KDI" },
  { id: "bf-duo-2", units: 2, label: "2 NutraHelps", detail: "+ 1 PataHelp", freeShipping: true, unitPrice: 98.5, total: 197, compareAt: 497.4, savings: 300.4, installments: 8, externalId: null, image: kitBf2.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/34LLBM8TUX" },
  { id: "bf-duo-3", units: 3, label: "3 NutraHelps", detail: "+ 2 PataHelps", freeShipping: true, badge: "Mais vendido", unitPrice: 82.33, total: 247, compareAt: 746.1, savings: 499.1, installments: 10, externalId: null, image: kitBf3.url, checkoutUrl: "https://seguro.pethelpoficial.com.br/r/QFWI9P4574" },
];

/**
 * Kits do PataHelp (página /pata), na ordem comercial definida para a oferta.
 * Sem link de checkout: o botão de compra rola até a oferta até os links serem enviados.
 */
export const pataVariants: [Variant, ...Variant[]] = [
  {
    id: "pata-3",
    units: 3,
    label: "3 potes",
    sublabel: "Compre 2, leve 3",
    detail: "R$ 53,27 por pote",
    tag: "Compre 2, leve 3",
    image: pataTrioKitImg.url,
    unitPrice: 53.27,
    total: 159.8,
    perPot: 53.27,
    installments: 5,
    freeShipping: true,
    externalId: null,
  },
  {
    id: "pata-1",
    units: 1,
    label: "1 pote",
    sublabel: "Balm 40 g",
    image: pataLataImg.url,
    unitPrice: 79.9,
    // Mesmo frete do pote único da /pele: soma ao preço total, como lá.
    shipping: 9.9,
    installments: 3,
    installmentValue: 29.93,
    freeShipping: false,
    externalId: null,
  },
];

/**
 * Kits do BocaHelp (página /boca), espelhando a estrutura comercial da /pata:
 * "3 potes" com frete grátis e "1 pote" com o mesmo frete do pote único da /pele.
 * Sem link de checkout: o botão de compra rola até a oferta até os links serem enviados.
 */
export const bocaVariants: [Variant, ...Variant[]] = [
  {
    id: "boca-3",
    units: 3,
    label: "3 potes",
    sublabel: "Compre 2, leve 3",
    detail: "R$ 53,27 por pote",
    tag: "Compre 2, leve 3",
    image: bocaTrioKitImg.url,
    unitPrice: 53.27,
    total: 159.8,
    perPot: 53.27,
    installments: 5,
    freeShipping: true,
    externalId: null,
  },
  {
    id: "boca-1",
    units: 1,
    label: "1 pote",
    sublabel: "Frasco 250 ml",
    image: bocaFrascoImg.url,
    unitPrice: 79.9,
    // Mesmo frete do pote único da /pele: soma ao preço total, como lá.
    shipping: 9.9,
    installments: 3,
    installmentValue: 29.93,
    freeShipping: false,
    externalId: null,
  },
];
