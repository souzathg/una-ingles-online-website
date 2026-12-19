import Image from "next/image";
import { getWhatsAppUrl, type WhatsAppMessageKey } from "@/lib/whatsapp";
import { ReviewsCarousel } from "./ReviewsCarousel";
import {
  CheckIcon,
  InstagramIcon,
  MicIcon,
  ThreadsIcon,
  UnaMonogram,
  WhatsAppIcon,
} from "./Icons";

interface ProgramCard {
  id: string;
  level: string;
  format: string;
  title: string;
  whatsappKey: WhatsAppMessageKey;
  description: string;
  image: string;
  alt: string;
}

const PROGRAMS: ProgramCard[] = [
  {
    id: "conversacao",
    level: "A2 – C1",
    format: "Aulas individuais",
    title: "Conversação na Prática",
    whatsappKey: "conversacao",
    description:
      "Destrave a fala desde a primeira aula com temas atuais, pronúncia natural e feedback acolhedor no seu ritmo.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    alt: "Aluna participando de uma aula online de conversação em inglês com notebook",
  },
  {
    id: "carreira",
    level: "B1 – C2",
    format: "Foco profissional",
    title: "Inglês para Carreira",
    whatsappKey: "carreira",
    description:
      "Prepare-se para entrevistas internacionais, reuniões diárias e apresentações com clareza e segurança.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    alt: "Profissional praticando inglês para carreira em ambiente de trabalho acolhedor",
  },
  {
    id: "viagens-exames",
    level: "A1 – C1",
    format: "Plano sob medida",
    title: "Viagens & Exames",
    whatsappKey: "viagensExames",
    description:
      "Do check-in no aeroporto ao IELTS e TOEFL: preparação prática para viver, viajar e estudar no exterior.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    alt: "Estudantes se preparando para exames internacionais e intercâmbio em inglês",
  },
];

export function LandingPage() {
  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F1D1A]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#C85A44] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
      >
        Pular para o conteúdo principal
      </a>

      {/* STICKY WARM HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD2] bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-4 px-6 py-3.5 sm:px-10">
          <a
            href="#inicio"
            aria-label="UNA inglês online, início"
            className="inline-flex items-center gap-3"
          >
            <UnaMonogram className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#1F1D1A]">
                UNA<span className="text-[#C85A44]">.</span>
              </span>
              <span className="mt-0.5 text-[11px] font-medium tracking-[0.06em] text-[#5C554D]">
                inglês online
              </span>
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm font-medium text-[#5C554D]">
              <li>
                <a
                  href="#inicio"
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 transition hover:bg-[#F2ECE3] hover:text-[#1F1D1A]"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#aulas"
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 transition hover:bg-[#F2ECE3] hover:text-[#1F1D1A]"
                >
                  Programas
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 transition hover:bg-[#F2ECE3] hover:text-[#1F1D1A]"
                >
                  Sobre a UNA
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 transition hover:bg-[#F2ECE3] hover:text-[#1F1D1A]"
                >
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          <a
            href={getWhatsAppUrl("trial")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#C85A44] px-5 py-2 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#B04A36]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar aula
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* LIGHT-FIRST WARM STUDIO HERO */}
        <section className="bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1140px] px-6 pt-10 pb-14 sm:px-10 sm:pt-16 sm:pb-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-[#E7EDE0] px-3.5 py-1 text-xs font-semibold text-[#5E7146]">
                    Aulas 100% ao vivo por Bruna Tioma
                  </span>
                  <span
                    lang="en"
                    className="inline-flex items-center rounded-full bg-[#F9EBE7] px-3.5 py-1 text-xs font-semibold text-[#B04A36]"
                  >
                    Speak with confidence
                  </span>
                </div>

                <h1
                  id="conteudo-principal"
                  tabIndex={-1}
                  className="font-display mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#1F1D1A] sm:text-5xl lg:text-[3.65rem]"
                >
                  Inglês real,{" "}
                  <br />
                  <span className="text-[#C85A44]">com confiança.</span>
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#5C554D] sm:text-lg">
                  Destrave sua conversa no seu ritmo na{" "}
                  <strong className="font-semibold text-[#1F1D1A]">
                    UNA inglês online
                  </strong>
                  . Aulas ao vivo e sob medida para adultos brasileiros que
                  querem falar com naturalidade no trabalho, em viagens e no dia
                  a dia.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={getWhatsAppUrl("trial")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C85A44] px-7 py-3 text-sm font-semibold text-[#FAF7F2] shadow-[0_8px_24px_rgba(200,90,68,0.22)] transition hover:-translate-y-0.5 hover:bg-[#B04A36]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Agendar aula experimental pelo WhatsApp
                  </a>

                  <a
                    href="#aulas"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#CFC3B4] bg-transparent px-6 py-3 text-sm font-semibold text-[#1F1D1A] transition hover:bg-[#F2ECE3]"
                  >
                    Conhecer programas
                  </a>
                </div>

                <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E5DDD2] pt-5 text-xs font-medium text-[#5C554D]">
                  <li className="inline-flex items-center gap-1.5">
                    <CheckIcon className="h-3.5 w-3.5 text-[#5E7146]" />
                    <span>Aulas individuais (1:1)</span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckIcon className="h-3.5 w-3.5 text-[#5E7146]" />
                    <span>Plano sob medida</span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckIcon className="h-3.5 w-3.5 text-[#5E7146]" />
                    <span>Horários flexíveis</span>
                  </li>
                </ul>
              </div>

              {/* Right Portrait + Studio Card */}
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-[24px] border border-[#E5DDD2] bg-[#F2ECE3] shadow-[0_16px_40px_rgba(31,29,26,0.08)]">
                    <Image
                      src="/bruna_head_shot.jpeg"
                      alt="Retrato da professora Bruna Tioma, fundadora da UNA inglês online, sorrindo"
                      fetchPriority="high"
                      loading="eager"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>

                  {/* Floating Warm Studio Highlight */}
                  <div className="mt-3 rounded-xl border border-[#E5DDD2] bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(31,29,26,0.08)] backdrop-blur-sm sm:absolute sm:-bottom-4 sm:-right-4 sm:mt-0 sm:max-w-[235px]">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9EBE7] text-[#C85A44]">
                        <MicIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-xs font-bold leading-tight text-[#1F1D1A]">
                          Espaço seguro para falar
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#5C554D]">
                          Inglês da vida real com Bruna
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AUTO-SPINNING REVIEWS CAROUSEL (SOFT LINEN) */}
        <ReviewsCarousel />

        {/* FEATURED PROGRAMS SECTION */}
        <section id="aulas" className="scroll-mt-16 bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1140px] px-6 py-16 sm:px-10 sm:py-22">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7146]">
                  Programas ao vivo
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#1F1D1A] sm:text-4xl">
                  Escolha o foco ideal para o seu momento
                </h2>
              </div>
              <a
                href={getWhatsAppUrl("evaluation")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#CFC3B4] px-6 py-2.5 text-sm font-semibold text-[#1F1D1A] transition hover:bg-[#F2ECE3]"
              >
                Não sei meu nível ainda
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROGRAMS.map((item) => (
                <article
                  key={item.id}
                  className="scroll-reveal group flex flex-col overflow-hidden rounded-[20px] border border-[#E5DDD2] bg-white shadow-[0_8px_24px_rgba(31,29,26,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#CFC3B4] hover:shadow-[0_16px_36px_rgba(31,29,26,0.09)]"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-[#F2ECE3]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      width={800}
                      height={550}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#E7EDE0] px-2.5 py-0.5 text-xs font-semibold text-[#5E7146]">
                        {item.level}
                      </span>
                      <span className="text-xs font-medium text-[#756C62]">
                        {item.format}
                      </span>
                    </div>

                    <h3 className="font-display mt-3.5 text-xl font-bold text-[#1F1D1A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C554D]">
                      {item.description}
                    </p>

                    <a
                      href={getWhatsAppUrl(item.whatsappKey)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-semibold text-[#B04A36] transition hover:text-[#C85A44]"
                    >
                      Agendar pelo WhatsApp <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT UNA & BRUNA SECTION */}
        <section id="sobre" className="scroll-mt-16 border-t border-[#E5DDD2] bg-white">
          <div className="mx-auto max-w-[1140px] px-6 py-16 sm:px-10 sm:py-22">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7146]">
                  Sobre a UNA (por Bruna Tioma)
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#1F1D1A] sm:text-4xl">
                  Acolhimento e método prático para você falar sem medo
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#5C554D]">
                  A{" "}
                  <strong className="font-semibold text-[#1F1D1A]">
                    UNA inglês online
                  </strong>{" "}
                  nasceu da prática pedagógica de{" "}
                  <strong className="font-semibold text-[#1F1D1A]">
                    Bruna Tioma
                  </strong>{" "}
                  com um propósito simples: unir você ao inglês falado na vida
                  real, sem fórmulas engessadas nem promessas milagrosas.
                </p>
                <p className="mt-3.5 text-base leading-relaxed text-[#5C554D]">
                  Aqui, cada encontro ao vivo combina escuta ativa, vocabulário
                  útil para a sua rotina e feedback claro, para você ganhar
                  confiança de verdade a cada semana.
                </p>

                {/* Testimonial Card (Soft Linen) */}
                <figure className="mt-8 rounded-2xl border border-[#E5DDD2] bg-[#F2ECE3] p-6">
                  <blockquote className="text-sm leading-relaxed text-[#1F1D1A] sm:text-[15px]">
                    “Eu entendia tudo lendo, mas travava nas reuniões em inglês.
                    Com a Bruna na UNA, ganhei confiança e fiz minha primeira
                    apresentação para o time internacional com tranquilidade.”
                  </blockquote>
                  <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DDD2] pt-3.5">
                    <div>
                      <span className="block text-sm font-semibold text-[#1F1D1A]">
                        Marina Costa
                      </span>
                      <span className="text-xs text-[#5C554D]">
                        Engenheira de Software, aluna UNA
                      </span>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-[#E7EDE0] px-3 py-1 text-xs font-semibold text-[#5E7146]">
                      Nível B2
                    </span>
                  </figcaption>
                </figure>

                <div className="mt-8">
                  <a
                    href={getWhatsAppUrl("methodology")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C85A44] px-7 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#B04A36]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Conhecer a metodologia na prática
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 scroll-reveal">
                <div className="overflow-hidden rounded-[24px] border border-[#E5DDD2] bg-[#FAF7F2]">
                  <Image
                    src="https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=900&q=80"
                    alt="Preparação de plano de aula personalizado na UNA inglês online"
                    loading="lazy"
                    width={900}
                    height={980}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[4/4.3] w-full object-cover object-top"
                  />
                </div>
                <p
                  lang="en"
                  className="font-display mt-4 text-right text-sm font-semibold tracking-wide text-[#756C62]"
                >
                  One, Two, Three: Speak!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONNECT / COMMUNITY CTA SECTION */}
        <section id="contato" className="scroll-mt-16 bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1140px] px-6 py-16 sm:px-10 sm:py-22">
            <div className="rounded-[24px] border border-[#E5DDD2] bg-[#F2ECE3] p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#5E7146]">
                    @unainglesonline
                  </span>
                  <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1F1D1A] sm:text-4xl">
                    Qual é o seu próximo objetivo em inglês?
                  </h2>
                  <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#5C554D]">
                    Conte para a gente pelo WhatsApp ou pelas redes sociais.
                    Vamos conversar 15 minutos sobre o seu nível atual e montar
                    um plano sob medida para você falar com segurança.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppUrl("trial")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C85A44] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#B04A36]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Agendar aula experimental
                    </a>

                    <a
                      href="https://instagram.com/unainglesonline"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#CFC3B4] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1D1A] transition hover:border-[#1F1D1A]"
                    >
                      <InstagramIcon className="h-4 w-4 text-[#C85A44]" />
                      Instagram
                    </a>
                    <a
                      href="https://www.threads.net/@unainglesonline"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#CFC3B4] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1D1A] transition hover:border-[#1F1D1A]"
                    >
                      <ThreadsIcon className="h-4 w-4 text-[#5C554D]" />
                      Threads
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 scroll-reveal">
                  <div className="overflow-hidden rounded-2xl border border-[#E5DDD2] bg-white">
                    <Image
                      src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1000&q=80"
                      alt="Conversa descontraída em aula de inglês focada em fluência"
                      loading="lazy"
                      width={1000}
                      height={760}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="aspect-[4/3.2] w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* WARM ESPRESSO FOOTER (~15% DARK CONTRAST ANCHOR) */}
      <footer
        className="bg-[#1C1917] text-[#FAF7F2]"
        style={{ colorScheme: "dark" }}
      >
        <div className="mx-auto max-w-[1140px] px-6 py-14 sm:px-10 sm:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Brand & CTAs */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <a
                  href="#inicio"
                  aria-label="UNA inglês online, voltar ao início"
                  className="inline-flex items-center gap-3"
                >
                  <UnaMonogram className="h-9 w-9 shrink-0" />
                  <span className="flex flex-col leading-none">
                    <span className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#FAF7F2]">
                      UNA<span className="text-[#E07A65]">.</span>
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium tracking-[0.06em] text-[#C9BFB2]">
                      inglês online
                    </span>
                  </span>
                </a>

                <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[#C9BFB2]">
                  Inglês real, com confiança. Aulas ao vivo e personalizadas por{" "}
                  <strong className="font-medium text-[#FAF7F2]">
                    Bruna Tioma
                  </strong>
                  .
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href="https://instagram.com/unainglesonline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] transition hover:border-white hover:bg-white hover:text-[#1C1917]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                  <a
                    href={getWhatsAppUrl("contact")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] transition hover:border-white hover:bg-white hover:text-[#1C1917]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href="https://www.threads.net/@unainglesonline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] transition hover:border-white hover:bg-white hover:text-[#1C1917]"
                  >
                    <ThreadsIcon className="h-3.5 w-3.5" />
                    Threads
                  </a>
                </div>
              </div>

              <p className="mt-8 text-xs text-[#9C9388]">
                UNA inglês online (por Bruna Tioma) © 2026
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#FAF7F2]">
                    Navegação
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#C9BFB2]">
                    <li>
                      <a href="#inicio" className="transition hover:text-white">
                        Início
                      </a>
                    </li>
                    <li>
                      <a href="#aulas" className="transition hover:text-white">
                        Programas
                      </a>
                    </li>
                    <li>
                      <a href="#sobre" className="transition hover:text-white">
                        Sobre a UNA
                      </a>
                    </li>
                    <li>
                      <a
                        href="#contato"
                        className="transition hover:text-white"
                      >
                        Contato
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-[#FAF7F2]">
                    Programas
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#C9BFB2]">
                    <li>
                      <a
                        href={getWhatsAppUrl("conversacao")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-white"
                      >
                        Conversação na Prática
                      </a>
                    </li>
                    <li>
                      <a
                        href={getWhatsAppUrl("carreira")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-white"
                      >
                        Inglês para Carreira
                      </a>
                    </li>
                    <li>
                      <a
                        href={getWhatsAppUrl("viagensExames")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-white"
                      >
                        Viagens &amp; Exames
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-[#FAF7F2]">
                    Comece agora
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#C9BFB2]">
                    <li>
                      <a
                        href={getWhatsAppUrl("trial")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-white"
                      >
                        Aula experimental
                      </a>
                    </li>
                    <li>
                      <a
                        href="mailto:contato@unainglesonline.com.br"
                        className="transition hover:text-white"
                      >
                        contato@unainglesonline.com.br
                      </a>
                    </li>
                    <li className="text-xs text-[#9C9388]">
                      @unainglesonline
                    </li>
                  </ul>
                </div>
              </div>

              <p
                lang="en"
                className="font-display mt-10 text-right text-lg font-semibold text-[#5C554D]"
              >
                Speak with confidence.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
