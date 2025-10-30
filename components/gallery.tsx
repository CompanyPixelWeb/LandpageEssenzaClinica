"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const categories = ["Todos", "Facial", "Corporal", "Harmonização"]

const results = [
  {
    category: "Facial",
    before: "/before-facial-treatment.jpg",
    after: "/after-facial-treatment-glowing-skin.jpg",
    title: "Rejuvenescimento Facial",
  },
  {
    category: "Harmonização",
    before: "/before-lip-filler.jpg",
    after: "/after-lip-filler-natural-results.jpg",
    title: "Preenchimento Labial",
  },
  {
    category: "Corporal",
    before: "/before-body-contouring.jpg",
    after: "/after-body-contouring-sculpted.jpg",
    title: "Modelagem Corporal",
  },
  { category: "Facial", before: "/before-botox.png", after: "/after-botox-smooth-forehead.jpg", title: "Botox" },
  {
    category: "Harmonização",
    before: "/before-facial-harmony.jpg",
    after: "/after-facial-harmony-balanced-features.jpg",
    title: "Harmonização Facial",
  },
  {
    category: "Corporal",
    before: "/before-cellulite-treatment.jpg",
    after: "/after-cellulite-treatment-smooth-skin.jpg",
    title: "Tratamento de Celulite",
  },
]

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredResults =
    activeCategory === "Todos" ? results : results.filter((result) => result.category === activeCategory)

  return (
    <section id="resultados" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">Resultados Reais</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Veja as transformações das nossas clientes. Resultados naturais que realçam a beleza única de cada pessoa.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? "bg-primary" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResults.map((result, index) => (
            <Card key={index} className="overflow-hidden group">
              <div className="relative aspect-[3/4]">
                <div className="absolute inset-0 grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <Image
                      src={result.before || "/placeholder.svg"}
                      alt={`Antes - ${result.title}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      Antes
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <Image
                      src={result.after || "/placeholder.svg"}
                      alt={`Depois - ${result.title}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
                      Depois
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{result.title}</h3>
                <p className="text-sm text-muted-foreground">{result.category}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
