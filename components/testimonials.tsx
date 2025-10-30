"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    age: 42,
    treatment: "Harmonização Facial",
    rating: 5,
    text: "Fiz harmonização facial na Essenza e o resultado ficou incrível! Muito natural, exatamente como eu queria. A Dra. Ana é super atenciosa e me deixou super segura durante todo o processo.",
  },
  {
    name: "Juliana Santos",
    age: 35,
    treatment: "Tratamento Corporal",
    rating: 5,
    text: "Comecei o tratamento corporal há 3 meses e já vejo muita diferença! A equipe é maravilhosa, a clínica é impecável e os resultados são reais. Super recomendo!",
  },
  {
    name: "Carla Oliveira",
    age: 48,
    treatment: "Rejuvenescimento Facial",
    rating: 5,
    text: "Estava com medo de fazer botox, mas a Dra. Mariana me explicou tudo com muita paciência. O resultado ficou perfeito, ninguém percebe que fiz nada, só dizem que estou com uma aparência descansada!",
  },
  {
    name: "Patricia Lima",
    age: 38,
    treatment: "Peeling e Limpeza",
    rating: 5,
    text: "Faço tratamentos faciais na Essenza há mais de um ano. Minha pele nunca esteve tão bonita! O atendimento é excepcional e os produtos são de altíssima qualidade.",
  },
  {
    name: "Fernanda Costa",
    age: 45,
    treatment: "Preenchimento Labial",
    rating: 5,
    text: "Sempre quis fazer preenchimento labial mas tinha receio. A equipe da Essenza me passou muita confiança e o resultado ficou lindo e natural. Estou muito feliz!",
  },
  {
    name: "Roberta Alves",
    age: 52,
    treatment: "Bioestimulador de Colágeno",
    rating: 5,
    text: "O bioestimulador de colágeno foi um divisor de águas para mim! Minha pele está mais firme e com aspecto muito mais jovem. Agradeço toda a dedicação da equipe!",
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">O Que Nossas Clientes Dizem</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            A satisfação das nossas clientes é nosso maior orgulho. Veja o que elas têm a dizer sobre a experiência na
            Essenza.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-primary text-primary" size={16} />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.text}"</p>
              <div className="border-t pt-4">
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.age} anos • {testimonial.treatment}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-muted/50 px-6 py-3 rounded-full">
            <Star className="fill-primary text-primary" size={20} />
            <span className="font-bold">4.9/5.0</span>
            <span className="text-muted-foreground">• Baseado em 500+ avaliações</span>
          </div>
        </div>
      </div>
    </section>
  )
}
