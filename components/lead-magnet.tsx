"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download } from "lucide-react"

export function LeadMagnet() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Lead magnet email submitted:", email)
    // Handle form submission
  }

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm mb-4">
                <Download size={16} />
                <span>Guia Gratuito</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">
                Guia Completo de Estética Facial
              </h2>
              <p className="text-white/90 leading-relaxed mb-6">
                Baixe gratuitamente nosso guia com tudo o que você precisa saber sobre tratamentos faciais: indicações,
                cuidados, resultados esperados e muito mais!
              </p>
              <ul className="space-y-2 text-white/90">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  Guia completo sobre cada tratamento
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  Dicas de cuidados pré e pós-procedimento
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  Como escolher o tratamento ideal para você
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 text-foreground">
              <h3 className="font-serif text-2xl font-bold mb-4">Receba o Guia Gratuito</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input type="text" placeholder="Seu nome" required />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Seu melhor e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Input type="tel" placeholder="Seu WhatsApp" required />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Baixar Guia Gratuito
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Seus dados estão seguros. Não compartilhamos com terceiros.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
