import { Shield, Award, Users, Heart } from "lucide-react"

export function CredibilityBar() {
  const credentials = [
    {
      icon: Shield,
      title: "Profissionais Certificados",
      subtitle: "pela ANVISA",
    },
    {
      icon: Award,
      title: "Produtos Originais",
      subtitle: "e Seguros",
    },
    {
      icon: Users,
      title: "Clínica com 9 anos",
      subtitle: "de Experiência",
    },
    {
      icon: Heart,
      title: "Atendimento Humanizado",
      subtitle: "e Rápido",
    },
  ]

  return (
    <section className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {credentials.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm md:text-base">{item.title}</p>
                <p className="text-xs md:text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
