import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="inicio" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/elegant-woman-smiling-in-modern-aesthetic-clinic-w.jpg"
                alt="Cliente satisfeita na Essenza"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Realce sua beleza com segurança, tecnologia e naturalidade.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                Tratamentos personalizados, profissionais especializados e resultados que valorizam o que há de mais
                bonito em você.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium text-base"
              >
                Agendar Avaliação Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-medium text-base bg-transparent"
              >
                Ver Antes & Depois
              </Button>
            </div>

            {/* Social proof */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <span className="text-sm font-medium">4.9/5</span>
                <span className="text-sm text-muted-foreground">— Mais de 5.000 clientes satisfeitos</span>
              </div>
              <p className="text-sm text-muted-foreground italic">Consulta gratuita — vagas limitadas semanalmente.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
