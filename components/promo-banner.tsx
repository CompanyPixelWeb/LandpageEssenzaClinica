import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function PromoBanner() {
  return (
    <section className="py-8 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles size={24} />
            <div>
              <div className="font-bold text-lg">Promoção Especial de Inauguração</div>
              <div className="text-sm opacity-90">20% de desconto em todos os tratamentos faciais até 31/12</div>
            </div>
          </div>
          <Button variant="secondary" className="whitespace-nowrap">
            Aproveite Agora
          </Button>
        </div>
      </div>
    </section>
  )
}
