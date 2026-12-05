import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Preciso saber exatamente o que quero trabalhar?",
    answer:
      "Não. A sessão diagnóstica é justamente o primeiro espaço de escuta para compreender sua demanda e identificar as questões que precisam ser investigadas.",
  },
  {
    question: "O atendimento é exclusivamente para mulheres cristãs?",
    answer:
      "Meu posicionamento e minha comunicação são direcionados especialmente às mulheres. A dimensão da fé e da espiritualidade pode fazer parte da compreensão da experiência individual, respeitando a história e as convicções de cada mulher.",
  },
  {
    question: "Como funciona o acompanhamento?",
    answer:
      "Após a sessão diagnóstica e havendo alinhamento para continuidade, o acompanhamento é organizado inicialmente em quatro sessões semanais, online, com duração de 50 a 60 minutos.",
  },
  {
    question: "A sessão diagnóstica está incluída nas quatro sessões?",
    answer:
      "Não. A sessão diagnóstica é realizada separadamente e antecede o ciclo inicial de acompanhamento.",
  },
  {
    question: "Como faço para começar?",
    answer:
      "Preencha o formulário pré-atendimento. Após analisar suas informações, entrarei em contato para orientar os próximos passos.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq) => (
        <details key={faq.question} className="group/faq">
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-6 py-6",
              "font-display text-lg text-foreground transition-colors",
              "marker:content-none hover:text-primary",
            )}
          >
            {faq.question}
            <Plus
              className="size-4 shrink-0 text-primary transition-transform duration-300 group-open/faq:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-7 text-[0.95rem] leading-relaxed text-muted-foreground">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
