import { Calendar, UserCheck, Sparkles, Heart } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    number: "01",
    title: "Agendamento",
    description: "Agende sua avaliação gratuita pelo WhatsApp, telefone ou site. Escolha o melhor horário para você.",
  },
  {
    icon: UserCheck,
    number: "02",
    title: "Avaliação Personalizada",
    description: "Nossa especialista analisa suas necessidades e cria um plano de tratamento exclusivo para você.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Tratamento",
    description: "Realizamos o procedimento com todo cuidado, usando produtos de alta qualidade e técnicas avançadas.",
  },
  {
    icon: Heart,
    number: "04",
    title: "Acompanhamento",
    description: "Fazemos o acompanhamento pós-tratamento para garantir os melhores resultados e sua satisfação.",
  },
]

export function Process() {
  return (
    <section id="como-funciona" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Como Funciona</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Nosso processo é simples e focado em você. Do primeiro contato ao acompanhamento, estamos ao seu lado em
            cada etapa da sua jornada de transformação.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <div className="text-4xl font-serif font-bold text-primary/20 mb-2">{step.number}</div>
                  <h3 className="font-serif text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
