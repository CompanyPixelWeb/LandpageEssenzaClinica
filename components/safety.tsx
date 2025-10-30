import { Shield, Award, Heart, CheckCircle } from "lucide-react"
import { Card } from "@/components/ui/card"

const safetyPoints = [
  {
    icon: Shield,
    title: "Produtos Certificados",
    description: "Utilizamos apenas produtos aprovados pela ANVISA e de marcas reconhecidas internacionalmente.",
  },
  {
    icon: Award,
    title: "Profissionais Qualificados",
    description: "Nossa equipe é formada por especialistas com certificações e anos de experiência.",
  },
  {
    icon: Heart,
    title: "Protocolos de Segurança",
    description: "Seguimos rigorosos protocolos de higiene e biossegurança em todos os procedimentos.",
  },
  {
    icon: CheckCircle,
    title: "Acompanhamento Completo",
    description: "Oferecemos suporte antes, durante e após cada tratamento para sua tranquilidade.",
  },
]

export function Safety() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">
            Sua Segurança é Nossa Prioridade
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Na Essenza, não abrimos mão da qualidade e segurança. Cada detalhe é pensado para proporcionar a melhor
            experiência com total tranquilidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {safetyPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <Card key={index} className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="font-serif text-lg font-bold mb-2">{point.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 bg-muted/30 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-serif text-2xl font-bold mb-4">Comprometimento com a Excelência</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Investimos constantemente em capacitação, tecnologia e produtos de última geração. Nossa clínica é
              regularizada e segue todas as normas da vigilância sanitária. Seu bem-estar e satisfação são nosso maior
              objetivo.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={20} />
                <span>Alvará Sanitário</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={20} />
                <span>Certificação ANVISA</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={20} />
                <span>Responsável Técnico</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
