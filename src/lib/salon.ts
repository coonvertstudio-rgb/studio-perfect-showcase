import hero from "@/assets/ss-hero.jpg";
import cilios from "@/assets/ss-cilios.jpg";
import micro from "@/assets/ss-micro.jpg";
import liso from "@/assets/ss-liso.jpg";
import coloracao from "@/assets/ss-coloracao.jpg";
import corte from "@/assets/ss-corte.jpg";
import unhas from "@/assets/ss-unhas.jpg";
import make from "@/assets/ss-make.jpg";

export const SALON = {
  name: "Studio Deluxe",
  tagline: "Beleza e cuidado para te deixar ainda mais linda",
  address: "Studio Deluxe · Estúdio demonstrativo",
  hours: "Atendimento com hora marcada",
  whatsapp: "5582991730616",
  contact: "https://convertstudio.com.br/",
  contactLabel: "Convert Studio",
  phone: "",
  phoneLabel: "",
  phoneHref: "",
  heroImg: hero,
};


export const PRODUCT = {
  isOwnConvertStudioDemo: true,
  label: "Produto demonstrativo próprio da Convert Studio",
  instagram: "",
  googleReviewsUrl: "",
  mapsEmbedUrl: "",
  directionsUrl: "",
  brandsEyebrow: "Produtos profissionais",
  brandsTitle: "Excelência também na escolha dos produtos.",
  brandsDescription: "Marcas profissionais que você encontra no salão.",
  brands: [] as string[],
  instagramEyebrow: "No Instagram",
  instagramTitle: "Acompanhe o dia a dia do salão",
  instagramDescription: "Novidades, cuidados e bastidores em",
  instagramHandle: "",
  phoneHelpTitle: "Não sabe qual procedimento é ideal para você?",
  phoneHelpDescription: "Ligue para a equipe do salão e receba uma orientação personalizada antes de marcar seu horário.",
  locationTitle: "Um espaço pensado para você.",
  ratingLabel: "Avaliações demonstrativas",
  ratingValue: "",
  reviewCount: "",
  authorityEyebrow: "O diferencial do seu negócio",
  authorityTitle: "Uma história que merece ser contada.",
  authorityText: "Apresente a trajetória, a equipe, a experiência e os diferenciais que tornam seu atendimento único. Cada detalhe é configurado com informações reais do estabelecimento.",
  authorityHighlight: "História, cuidado e identidade própria",
};

export const waLink = (msg: string) => SALON.whatsapp ? `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(msg)}` : null;

export type Category = "Olhar" | "Cabelos" | "Unhas & make";

/** Portfolio highlight: each card is a distinct visual result; categories may repeat. */
export type PortfolioCard = { id: string; title: string; category: Category; copy: string; img: string; serviceId: string; };

export const PORTFOLIO: PortfolioCard[] = [
  { id: "design-sobrancelhas", title: "Design de sobrancelhas", category: "Olhar", copy: "Design personalizado para valorizar o olhar.", img: hero, serviceId: "sobrancelhas" },
  { id: "micropigmentacao", title: "Micropigmentação", category: "Olhar", copy: "Pigmentação com desenho pensado para cada rosto.", img: micro, serviceId: "micropigmentacao" },
  { id: "cilios", title: "Cílios", category: "Olhar", copy: "Realce do olhar com atendimento especializado.", img: cilios, serviceId: "cilios" },
  { id: "progressiva", title: "Progressiva", category: "Cabelos", copy: "Fios alinhados e acabamento liso.", img: liso, serviceId: "progressiva" },
  { id: "coloracao", title: "Coloração & ombré hair", category: "Cabelos", copy: "Cor e iluminação para renovar o visual.", img: coloracao, serviceId: "coloracao" },
  { id: "corte-escova", title: "Corte & escova", category: "Cabelos", copy: "Corte e finalização para o dia a dia.", img: corte, serviceId: "corte" },
  { id: "unhas", title: "Manicure & pedicure", category: "Unhas & make", copy: "Cuidados e acabamento para mãos e pés.", img: unhas, serviceId: "unhas" },
  { id: "make-penteado", title: "Maquiagem & penteados", category: "Unhas & make", copy: "Produção para ocasiões especiais.", img: make, serviceId: "make" },
];

export function validatePortfolio(cards: readonly PortfolioCard[]) {
  if (cards.length < 6 || cards.length > 8) throw new Error("A prévia deve apresentar de 6 a 8 cards; a oferta completa utiliza 8.");
  if (new Set(cards.map((card) => card.id)).size !== cards.length) throw new Error("Os IDs dos cards do portfólio devem ser únicos.");
}

export type Service = { id: string; title: string; short: string; category: Category; copy: string; cta: string; img: string; pros: string[] };

export const SERVICES: Service[] = [
  { id: "sobrancelhas", title: "Design de sobrancelhas", short: "SOBRANCELHAS", category: "Olhar", copy: "A especialidade da casa: desenho pensado para o formato do seu rosto.", cta: "Quero horário para sobrancelhas", img: hero, pros: [] },
  { id: "micropigmentacao", title: "Micropigmentação", short: "MICROPIGMENTAÇÃO", category: "Olhar", copy: "Procedimento de pigmentação na pele. Tire suas dúvidas com o salão antes de marcar.", cta: "Quero horário para micropigmentação", img: micro, pros: [] },
  { id: "cilios", title: "Cílios", short: "CÍLIOS", category: "Olhar", copy: "Atendimento em cílios para quem quer um olhar mais marcado.", cta: "Quero horário para cílios", img: cilios, pros: [] },
  { id: "progressiva", title: "Progressiva · Liso perfeito", short: "LISO PERFEITO", category: "Cabelos", copy: "“O liso perfeito você encontra aqui” — alisamento para fios lisos e alinhados.", cta: "Quero horário para progressiva", img: liso, pros: [] },
  { id: "coloracao", title: "Coloração & ombré hair", short: "OMBRÉ HAIR", category: "Cabelos", copy: "Mudança de cor ou degradê do escuro ao claro. O tom é combinado com você.", cta: "Quero horário para coloração", img: coloracao, pros: [] },
  { id: "corte", title: "Corte & escova", short: "CORTE & ESCOVA", category: "Cabelos", copy: "Para renovar o formato ou sair com os fios escovados e finalizados.", cta: "Quero horário para corte ou escova", img: corte, pros: [] },
  { id: "unhas", title: "Manicure & pedicure", short: "UNHAS", category: "Unhas & make", copy: "Mãos e pés cuidados, com a cor que você escolher.", cta: "Quero horário para unhas", img: unhas, pros: [] },
  { id: "make", title: "Maquiagem & penteados", short: "MAQUIAGEM", category: "Unhas & make", copy: "Produção para eventos e ocasiões especiais, da make ao penteado.", cta: "Quero horário para maquiagem", img: make, pros: [] },
];

export const CATEGORIES: ("Todos" | Category)[] = ["Todos", "Olhar", "Cabelos", "Unhas & make"];
export const PERIODS = ["Manhã", "Início da tarde", "Fim da tarde"];
export const NO_PREF = "Sem preferência";

export function fmtDate(d: string) {
  if (!d) return "A combinar";
  const [y, m, dd] = d.split("-");
  return `${dd}/${m}/${y}`;
}

export function buildBookingMessage(o: { service: string; pro?: string | null; date: string; period: string; time?: string; notes: string }) {
  return [
    `Solicitação de horário — ${SALON.name}`,
    `Olá! Gostaria de solicitar um horário:`,
    ``,
    `• Serviço: ${o.service}`,
    ...(o.pro ? [`• Profissional: ${o.pro}`] : []),
    `• Data preferida: ${fmtDate(o.date)}`,
    `• Horário preferido: ${[o.period, o.time].filter(Boolean).join(" · ") || "A combinar"}`,
    ...(o.notes.trim() ? [`• Observação: ${o.notes.trim()}`] : []),
    ``,
    `Aguardo a confirmação da disponibilidade.`,
  ].join("\n");
}

/** Local date (YYYY-MM-DD), avoiding UTC shift. */
export function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
