"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Os procedimentos são seguros?",
    answer:
      "Sim! Todos os nossos procedimentos são realizados por profissionais qualificados, utilizamos apenas produtos certificados pela ANVISA e seguimos rigorosos protocolos de segurança e higiene.",
  },
  {
    question: "Quanto tempo duram os resultados?",
    answer:
      "A duração varia de acordo com o tratamento. Botox dura de 4 a 6 meses, preenchimentos de 12 a 18 meses, e tratamentos corporais têm resultados duradouros com manutenção adequada.",
  },
  {
    question: "Os procedimentos doem?",
    answer:
      "A maioria dos procedimentos causa apenas um leve desconforto. Utilizamos anestésicos tópicos quando necessário e nossa equipe é treinada para tornar a experiência o mais confortável possível.",
  },
  {
    question: "Qual é o tempo de recuperação?",
    answer:
      "A maioria dos tratamentos não requer tempo de recuperação. Você pode retornar às atividades normais imediatamente. Alguns procedimentos podem causar leve vermelhidão que desaparece em poucas horas.",
  },
  {
    question: "Como funciona a primeira consulta?",
    answer:
      "A primeira consulta é uma avaliação gratuita onde conversamos sobre seus objetivos, analisamos suas necessidades e criamos um plano de tratamento personalizado. Não há compromisso de realizar o procedimento.",
  },
  {
    question: "Posso parcelar os tratamentos?",
    answer:
      "Sim! Oferecemos diversas opções de pagamento, incluindo parcelamento no cartão de crédito. Também temos planos mensais que oferecem economia e flexibilidade.",
  },
  {
    question: "Qual a idade mínima para fazer os tratamentos?",
    answer:
      "A idade mínima varia de acordo com o procedimento. Para tratamentos preventivos, geralmente a partir de 25 anos. Para procedimentos mais invasivos, recomendamos a partir de 30 anos. Avaliamos cada caso individualmente.",
  },
  {
    question: "Preciso fazer algum preparo antes do tratamento?",
    answer:
      "Depende do procedimento. Na maioria dos casos, não é necessário preparo especial. Durante a avaliação, fornecemos todas as orientações necessárias para o seu tratamento específico.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Perguntas Frequentes</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Tire suas dúvidas sobre nossos tratamentos e procedimentos. Se não encontrar a resposta que procura, entre
            em contato conosco!
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-background rounded-lg border border-border overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold pr-4">{faq.question}</span>
                <ChevronDown
                  className={`flex-shrink-0 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  size={20}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-muted-foreground leading-relaxed">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
