import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const packages = [
  {
    name: "Essencial",
    price: "R$ 299",
    period: "/mês",
    description: "Perfeito para quem está começando",
    features: [
      "1 sessão de limpeza de pele",
      "1 sessão de drenagem linfática",
      "Avaliação mensal",
      "Desconto de 10% em produtos",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "R$ 599",
    period: "/mês",
    description: "Nosso plano mais popular",
    features: [
      "2 sessões de tratamento facial",
      "2 sessões de tratamento corporal",
      "Avaliação quinzenal",
      "Desconto de 15% em produtos",
      "Prioridade no agendamento",
    ],
    popular: true,
  },
  {
    name: "VIP",
    price: "R$ 999",
    period: "/mês",
    description: "Experiência completa e exclusiva",
    features: [
      "Tratamentos ilimitados",
      "Avaliação semanal",
      "Desconto de 20% em produtos",
      "Agendamento prioritário",
      "Acesso a tratamentos exclusivos",
      "Consultoria personalizada",
    ],
    popular: false,
  },
]

export function Packages() {
  return (
    <section id="planos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Planos e Pacotes</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Escolha o plano ideal para você e economize com nossos pacotes mensais. Todos incluem acompanhamento
            profissional e produtos de alta qualidade.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card key={index} className={`p-8 relative ${pkg.popular ? "border-primary border-2 shadow-lg" : ""}`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Mais Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="font-serif text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  <span className="text-muted-foreground">{pkg.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-primary flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${pkg.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                variant={pkg.popular ? "default" : "outline"}
              >
                Escolher Plano
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Prefere pagar por sessão? Também oferecemos atendimento avulso.</p>
          <Button variant="outline">Ver Preços Avulsos</Button>
        </div>
      </div>
    </section>
  )
}
