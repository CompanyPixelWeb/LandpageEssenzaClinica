import { Card } from "@/components/ui/card"
import Image from "next/image"

const team = [
  {
    name: "Dra. Ana Paula Silva",
    role: "Biomédica Esteta",
    credentials: "CRBM 12345 | Especialista em Harmonização Facial",
    image: "/professional-female-doctor-aesthetic-clinic.jpg",
  },
  {
    name: "Dra. Mariana Costa",
    role: "Fisioterapeuta Dermato-Funcional",
    credentials: "CREFITO 67890 | Especialista em Tratamentos Corporais",
    image: "/placeholder-3po79.png",
  },
  {
    name: "Dra. Juliana Mendes",
    role: "Esteticista",
    credentials: "Especialista em Tratamentos Faciais Avançados",
    image: "/professional-female-aesthetician-beauty-clinic.jpg",
  },
]

export function Team() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Conheça Nossa Equipe</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Profissionais altamente qualificadas e apaixonadas por realçar a beleza natural de cada cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative aspect-square">
                <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-serif text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.credentials}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
