import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Droplet, Zap, Scissors } from "lucide-react"

const treatments = [
  {
    icon: Sparkles,
    category: "Tratamentos Faciais",
    title: "Rejuvenescimento e Harmonização",
    description:
      "Botox, preenchimento com ácido hialurônico, bioestimuladores de colágeno, peeling químico e limpeza de pele profunda.",
    benefits: ["Reduz linhas de expressão", "Harmoniza traços faciais", "Estimula colágeno natural"],
  },
  {
    icon: Droplet,
    category: "Tratamentos Corporais",
    title: "Modelagem e Bem-estar",
    description:
      "Criolipólise, drenagem linfática, massagem modeladora, radiofrequência corporal e tratamentos para celulite.",
    benefits: ["Reduz medidas", "Melhora circulação", "Tonifica a pele"],
  },
  {
    icon: Zap,
    category: "Estética Avançada",
    title: "Tecnologia de Ponta",
    description:
      "Laser para manchas e rejuvenescimento, microagulhamento com drug delivery, ultrassom microfocado e LED terapia.",
    benefits: ["Resultados duradouros", "Tecnologia aprovada", "Procedimentos seguros"],
  },
  {
    icon: Scissors,
    category: "Cuidados Especiais",
    title: "Tratamentos Personalizados",
    description:
      "Protocolos exclusivos desenvolvidos para suas necessidades específicas, combinando diferentes técnicas.",
    benefits: ["Avaliação individual", "Plano personalizado", "Acompanhamento contínuo"],
  },
]

export function Treatments() {
  return (
    <section id="tratamentos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Tratamentos que Transformam</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Oferecemos uma ampla gama de procedimentos estéticos, sempre com foco em resultados naturais e na sua
            segurança. Cada tratamento é personalizado para atender suas necessidades únicas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-primary font-medium mb-1">{treatment.category}</div>
                    <h3 className="font-serif text-xl font-bold mb-2">{treatment.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{treatment.description}</p>
                    <ul className="space-y-2 mb-4">
                      {treatment.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" size="sm">
                      Saiba Mais
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Agende uma Avaliação Gratuita
          </Button>
        </div>
      </div>
    </section>
  )
}
