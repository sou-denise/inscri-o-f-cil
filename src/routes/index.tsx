import { createFileRoute } from "@tanstack/react-router";

import autoraAsset from "@/assets/autora.png.asset.json";
import { Faq } from "@/components/faq";
import { RegistrationCTA } from "@/components/registration-cta";
import { FORM_QUESTIONS, FORM_URL } from "@/lib/registration";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Autorização Interna | Atendimento individual em Neuropsicanálise" },
      {
        name: "description",
        content:
          "Atendimento individual online para mulheres 38+, no Brasil e no exterior. Comece pela sessão diagnóstica: preencha o formulário pré-atendimento e fale comigo.",
      },
      { property: "og:title", content: "Autorização Interna | Atendimento individual" },
      {
        property: "og:description",
        content:
          "Neuropsicanálise e subjetividade feminina. Solicite sua sessão diagnóstica pelo formulário pré-atendimento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#f6f1e8" },
    ],
    links: [],
  }),
  component: Index,
});

const territories = [
  {
    number: "01",
    title: "Validação e desautorização interna",
    body: "A necessidade de aprovação, a dificuldade de reconhecer o próprio valor e os conflitos entre confiar em si mesma e depender da confirmação externa.",
  },
  {
    number: "02",
    title: "Identidade e subjetividade feminina",
    body: "Sua história, autoimagem emocional, identidade e os padrões que participam da maneira como você se percebe para além dos papéis que desempenha.",
  },
  {
    number: "03",
    title: "Permissão, escolhas e ocupação de espaços",
    body: "A relação com seus desejos, a culpa, o descanso, a prosperidade, os limites e a possibilidade de sustentar suas próprias decisões.",
  },
  {
    number: "04",
    title: "Designação, missão e propósito",
    body: "A relação entre fé, pertencimento, propósito e as escolhas necessárias para viver de maneira coerente com aquilo que você reconhece como significativo.",
  },
];

const recognitions = [
  "Sabem o que desejam, mas sentem culpa quando precisam escolher a si mesmas.",
  "São reconhecidas por sua competência, mas ainda questionam o próprio valor.",
  "Sustentam muitas responsabilidades, mas encontram dificuldade para respeitar seus limites.",
  "Desejam avançar, mas percebem conflitos quando precisam assumir novas posições.",
  "Reconhecem seu propósito e suas convicções, mas nem sempre conseguem traduzi-los em escolhas e atitudes.",
];

const steps = [
  {
    label: "1. Sessão diagnóstica",
    body: "Nosso primeiro encontro é uma sessão individual de escuta e investigação inicial. Vamos compreender sua demanda, sua história e os conflitos que motivaram sua busca por acompanhamento. A partir dessa primeira sessão, serão avaliados os direcionamentos possíveis para seu processo.",
  },
  {
    label: "2. Acompanhamento individual",
    body: "Havendo alinhamento para continuidade, o acompanhamento acontece com encontros semanais, em modalidade online, com duração de 50 a 60 minutos e planejamento inicial de quatro sessões. A sessão diagnóstica é realizada separadamente desse ciclo inicial.",
  },
  {
    label: "3. Continuidade",
    body: "Ao final das quatro sessões, avaliamos a evolução do processo e a necessidade de continuidade, considerando suas necessidades individuais.",
  },
];

const nav = [
  { href: "#reconhecimento", label: "Para quem é" },
  { href: "#autorizacao-interna", label: "Autorização Interna" },
  { href: "#territorios", label: "O que investigamos" },
  { href: "#processo", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Recognition />
        <Concept />
        <Territories />
        <Process />
        <About />
        <RequestBand />
        <FormPreview />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="#topo" className="flex items-baseline gap-2">
          <span className="font-display text-lg tracking-tight text-foreground">
            Autorização Interna
          </span>
          <span className="hidden text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase sm:inline">
            Neuropsicanálise
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções da página">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[0.78rem] tracking-wide text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <RegistrationCTA size="md">Solicitar atendimento</RegistrationCTA>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden paper-grain">
      <div className="pointer-events-none absolute -top-32 right-[-10%] size-[34rem] rounded-full bg-clay-soft/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pt-20 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pt-28 lg:pb-32">
        <div className="rise-in">
          <p className="mb-6 flex items-center gap-3 text-[0.7rem] tracking-[0.24em] text-primary uppercase">
            <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
            Atendimento individual · Online
          </p>
          <h1 className="text-balance-pretty font-display text-4xl leading-[1.08] font-light tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]">
            Nem sempre falta capacidade.{" "}
            <span className="italic text-primary">
              Às vezes, existe algo que precisa ser compreendido.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
            Você sabe o que construiu. Reconhece suas capacidades, tem responsabilidades, desejos
            e, muitas vezes, clareza sobre aquilo que deseja viver. Mas reconhecer sua capacidade
            não significa, necessariamente, conseguir sustentá-la internamente.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <RegistrationCTA size="lg">Solicitar atendimento individual</RegistrationCTA>
            <a
              href="#autorizacao-interna"
              className="text-[0.8rem] tracking-wide text-muted-foreground underline decoration-border underline-offset-8 transition-colors hover:text-primary"
            >
              Conhecer o trabalho
            </a>
          </div>
          <p className="mt-8 text-[0.78rem] tracking-[0.12em] text-muted-foreground uppercase">
            Atendimento online para mulheres 38+ · Brasil e exterior
          </p>
        </div>

        <aside className="rise-in border-l border-border pl-8 lg:pb-4">
          <p className="text-[0.7rem] tracking-[0.24em] text-muted-foreground uppercase">
            A pergunta que orienta o trabalho
          </p>
          <p className="mt-6 font-display text-2xl leading-snug font-light text-foreground italic sm:text-[1.7rem]">
            “O que acontece dentro de mim entre reconhecer aquilo que desejo viver e conseguir me
            permitir viver isso?”
          </p>
          <p className="mt-6 text-[0.92rem] leading-relaxed text-muted-foreground">
            É sobre essa investigação que se fundamenta meu trabalho: a distância entre saber o que
            se deseja e sustentar internamente o lugar que se está construindo.
          </p>
        </aside>
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section id="reconhecimento" className="border-y border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-balance-pretty font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
              Existem mulheres que conquistaram reconhecimento, desenvolveram competências e
              construíram uma trajetória
            </h2>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-muted-foreground">
              …e ainda encontram dificuldades na maneira como se percebem e se posicionam.
            </p>
          </div>
          <ul className="space-y-5">
            {recognitions.map((item) => (
              <li key={item} className="flex gap-4 border-b border-border/70 pb-5 last:border-0">
                <span
                  className="mt-2 size-1.5 shrink-0 rotate-45 bg-primary/70"
                  aria-hidden="true"
                />
                <span className="text-[0.98rem] leading-relaxed text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-14 max-w-3xl border-l-2 border-primary/40 pl-6 text-[1.05rem] leading-relaxed text-foreground italic">
          Essas experiências não são necessariamente sinais de incapacidade ou falta de
          determinação. Podem revelar conflitos internos, padrões de comportamento e aspectos da
          própria história que merecem ser investigados. Compreender esses conflitos é diferente de
          simplesmente tentar vencê-los.
        </p>
      </div>
    </section>
  );
}

function Concept() {
  return (
    <section id="autorizacao-interna" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-5 text-[0.7rem] tracking-[0.24em] text-primary uppercase">
            Conceito autoral
          </p>
          <h2 className="font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
            O que é Autorização Interna?
          </h2>
          <p className="mt-7 text-[1.02rem] leading-relaxed text-muted-foreground">
            Autorização Interna é o conceito autoral que fundamenta minha investigação sobre a
            subjetividade feminina e dá nome ao meu livro publicado na Amazon.
          </p>
          <p className="mt-6 font-display text-xl leading-relaxed font-light text-foreground italic">
            Por que uma mulher pode reconhecer sua competência, saber o que deseja e reunir
            condições para avançar, mas ainda encontrar dificuldades para sustentar internamente o
            lugar que está construindo?
          </p>
        </div>
        <div className="lg:pt-14">
          <p className="text-[1.02rem] leading-relaxed text-muted-foreground">
            Meu trabalho investiga essa distância considerando a história pessoal, a identidade, os
            padrões de comportamento, os conflitos internos, o desejo, a culpa e a relação da mulher
            com suas próprias escolhas.
          </p>
          <div className="mt-8 border border-border bg-card p-7 shadow-paper">
            <p className="text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
              A proposta
            </p>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-foreground">
              Não é ensinar você a se tornar outra pessoa. É criar condições para compreender melhor
              sua dinâmica interna e a maneira como ela participa da sua experiência de vida.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Territories() {
  return (
    <section id="territorios" className="border-y border-border bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-5 text-[0.7rem] tracking-[0.24em] text-gold uppercase">
            Territórios de investigação
          </p>
          <h2 className="font-display text-3xl leading-tight font-light tracking-tight sm:text-4xl">
            O que investigamos no atendimento?
          </h2>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-muted">
            Meu trabalho se organiza em quatro territórios de investigação da subjetividade
            feminina.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden border border-ink-foreground/12 bg-ink-foreground/12 sm:grid-cols-2">
          {territories.map((territory) => (
            <article key={territory.number} className="bg-ink p-8 lg:p-10">
              <p className="font-display text-3xl font-light text-gold">{territory.number}</p>
              <h3 className="mt-5 font-display text-xl leading-snug font-normal">{territory.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">{territory.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-[0.95rem] leading-relaxed text-ink-muted italic">
          Esses territórios orientam minha investigação, mas não representam etapas obrigatórias.
          Cada mulher chega com uma história e uma demanda particular.
        </p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="processo" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="max-w-2xl">
        <p className="mb-5 text-[0.7rem] tracking-[0.24em] text-primary uppercase">
          Como começa
        </p>
        <h2 className="font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
          Seu atendimento individual começa pela sua história
        </h2>
        <p className="mt-6 text-[1.02rem] leading-relaxed text-muted-foreground">
          Não trabalho com respostas prontas ou um protocolo igual para todas as mulheres. O
          acompanhamento é individualizado e começa com uma sessão diagnóstica, dedicada a
          compreender seu momento e identificar as questões que precisam ser investigadas.
        </p>
      </div>
      <ol className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-14">
        {steps.map((step) => (
          <li key={step.label} className="border-t border-border pt-6">
            <h3 className="font-display text-lg tracking-tight text-primary">{step.label}</h3>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-9">
          <h2 className="font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
            Sobre mim
          </h2>
          <figure className="relative max-w-[19rem]">
            <span
              className="absolute -top-3 -left-3 -z-10 h-full w-full border border-primary/30"
              aria-hidden="true"
            />
            <img
              src={autoraAsset.url}
              alt="Retrato da neuropsicanalista responsável pelo atendimento individual Autorização Interna"
              className="aspect-[4/5] w-full object-cover object-center shadow-paper"
              loading="lazy"
            />
            <figcaption className="mt-5 text-[0.7rem] leading-relaxed tracking-[0.18em] text-muted-foreground uppercase">
              Neuropsicanalista · Autora do livro
              <br />
              Autorização Interna
            </figcaption>
          </figure>
        </div>
        <div className="space-y-6 text-[1.02rem] leading-relaxed text-muted-foreground lg:pt-2">
          <p className="text-foreground">
            Sou Neuropsicanalista, Terapeuta de Mulheres, especialista em Subjetividade Feminina e
            doutoranda em Neuropsicanálise.
          </p>
          <p>
            Sou autora do livro <em>Autorização Interna</em>, publicado na Amazon, obra que apresenta
            a reflexão que fundamenta meu posicionamento e minha investigação sobre a experiência
            feminina.
          </p>
          <p>
            Minha atuação é dedicada à compreensão dos conflitos internos que atravessam a
            identidade, a validação, as escolhas e a maneira como as mulheres se relacionam consigo
            mesmas e com os espaços que constroem. Meu trabalho tem como público as mulheres
            cristãs que desejam aprofundar a compreensão de si mesmas, considerando também a relação
            entre subjetividade, fé, propósito e vida prática.
          </p>
          <p className="border-l-2 border-primary/40 pl-6 text-foreground italic">
            Acredito que compreender a própria história é parte importante de construir uma relação
            mais consciente com quem se é e com aquilo que se deseja viver.
          </p>
        </div>
      </div>
    </section>
  );
}

function RequestBand() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <h2 className="text-balance-pretty font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
            Você não precisa chegar com todas as respostas. Mas pode começar fazendo as perguntas
            certas.
          </h2>
          <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
            Talvez você já tenha tentado mudar comportamentos, buscar respostas ou encontrar
            explicações para aquilo que sente. Mas algumas questões exigem mais do que orientação.
            Exigem escuta, investigação e compreensão.
          </p>
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
            Se você reconhece uma distância entre aquilo que sabe que deseja viver e aquilo que
            consegue sustentar internamente, o atendimento individual pode ser um espaço para
            começar essa investigação. O primeiro passo é compreender seu momento.
          </p>
        </div>
        <div className="border border-border bg-card p-8 shadow-paper lg:p-10">
          <p className="text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
            Primeiro passo
          </p>
          <p className="mt-5 font-display text-2xl leading-snug font-light text-foreground">
            Solicite sua sessão diagnóstica.
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            Preencha o formulário pré-atendimento. Suas informações serão analisadas
            individualmente para que eu possa compreender sua demanda e orientar os próximos
            passos.
          </p>
          <RegistrationCTA size="lg" className="mt-8 w-full">
            Quero solicitar meu atendimento
          </RegistrationCTA>
          <p className="mt-5 text-center text-[0.75rem] tracking-[0.1em] text-muted-foreground uppercase">
            Atendimento individual online · Brasil e exterior
          </p>
        </div>
      </div>
    </section>
  );
}

function FormPreview() {
  return (
    <section id="formulario" className="border-y border-border bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 text-[0.7rem] tracking-[0.24em] text-gold uppercase">
            Formulário pré-atendimento
          </p>
          <h2 className="font-display text-3xl leading-tight font-light tracking-tight sm:text-4xl">
            O que vou perguntar antes do nosso primeiro encontro
          </h2>
          <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink-muted">
            Leva poucos minutos. Suas respostas me ajudam a compreender sua demanda antes de
            conversarmos, para que o primeiro encontro já comece no lugar certo.
          </p>
          <RegistrationCTA size="lg" variant="ink" className="mt-9">
            Abrir o formulário de inscrição
          </RegistrationCTA>
        </div>
        <div>
          <ol className="space-y-4">
            {FORM_QUESTIONS.map((question, index) => (
              <li
                key={question}
                className="flex gap-4 border-b border-ink-foreground/12 pb-4 last:border-0"
              >
                <span className="font-display text-sm text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.95rem] leading-relaxed text-ink-foreground/90">
                  {question}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[0.85rem] leading-relaxed text-ink-muted">
            Todas as informações colocadas no formulário são sigilosas. Aqui é um lugar seguro e
            muito ético.
          </p>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-[0.8rem] tracking-wide text-gold underline underline-offset-4 transition-colors hover:text-ink-foreground"
          >
            Ler o formulário antes de responder
          </a>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="duvidas" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="mb-5 text-[0.7rem] tracking-[0.24em] text-primary uppercase">
            Dúvidas frequentes
          </p>
          <h2 className="font-display text-3xl leading-tight font-light tracking-tight text-foreground sm:text-4xl">
            Antes de solicitar
          </h2>
        </div>
        <Faq />
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg tracking-tight text-foreground">
            Autorização Interna
          </p>
          <p className="mt-2 text-[0.85rem] text-muted-foreground">
            Neuropsicanálise e subjetividade feminina · Atendimento individual online para mulheres
            38+ · Brasil e exterior.
          </p>
        </div>
        <RegistrationCTA>Solicitar meu atendimento</RegistrationCTA>
      </div>
    </footer>
  );
}
