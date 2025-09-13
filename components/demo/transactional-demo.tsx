"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Ticket, AlertTriangle, Megaphone } from "lucide-react"

export function TransactionalDemo() {
  const [loading, setLoading] = useState<string | null>(null)

  const simulateMention = async () => {
    setLoading("mention")
    try {
      await fetch("/api/events/mention", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mentionedUserId: "user1",
          mentionedBy: "Maria Santos",
          context: 'um comentário no projeto "Sistema de Vendas"',
          link: "/projects/sistema-vendas",
        }),
      })
      alert("Notificação de menção criada!")
    } catch (error) {
      alert("Erro ao criar notificação")
    } finally {
      setLoading(null)
    }
  }

  const simulateTicket = async () => {
    setLoading("ticket")
    try {
      await fetch("/api/events/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user1",
          ticketId: Math.floor(Math.random() * 9999).toString(),
          title: "Problema no sistema de login",
          priority: "high",
        }),
      })
      alert("Notificação de ticket criada!")
    } catch (error) {
      alert("Erro ao criar notificação")
    } finally {
      setLoading(null)
    }
  }

  const simulatePlanExpiry = async () => {
    setLoading("plan")
    try {
      await fetch("/api/events/plan-expiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user1",
          planType: "Pro",
          daysLeft: Math.floor(Math.random() * 7) + 1,
          renewLink: "/billing",
        }),
      })
      alert("Notificação de vencimento criada!")
    } catch (error) {
      alert("Erro ao criar notificação")
    } finally {
      setLoading(null)
    }
  }

  const simulateCampaign = async () => {
    setLoading("campaign")
    try {
      const campaigns = [
        {
          title: "Oferta especial!",
          message: "Desconto de 50% em todos os planos até sexta-feira!",
        },
        {
          title: "Nova funcionalidade!",
          message: "Agora você pode exportar relatórios em PDF",
        },
        {
          title: "Webinar gratuito",
          message: "Participe do nosso webinar sobre produtividade na próxima terça",
        },
      ]

      const campaign = campaigns[Math.floor(Math.random() * campaigns.length)]

      await fetch("/api/events/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...campaign,
          campaignId: `camp_${Date.now()}`,
          link: "/campaigns",
        }),
      })
      alert("Notificação de campanha criada!")
    } catch (error) {
      alert("Erro ao criar notificação")
    } finally {
      setLoading(null)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulador de Eventos Transacionais</CardTitle>
        <CardDescription>Teste os diferentes tipos de notificações transacionais do sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={simulateMention}
            disabled={loading === "mention"}
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
            variant="outline"
          >
            <MessageSquare className="h-6 w-6 text-blue-600" />
            <div className="text-center">
              <div className="font-medium">Simular Menção</div>
              <div className="text-xs text-muted-foreground">
                {loading === "mention" ? "Criando..." : "Alguém te marcou"}
              </div>
            </div>
          </Button>

          <Button
            onClick={simulateTicket}
            disabled={loading === "ticket"}
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
            variant="outline"
          >
            <Ticket className="h-6 w-6 text-green-600" />
            <div className="text-center">
              <div className="font-medium">Simular Ticket</div>
              <div className="text-xs text-muted-foreground">
                {loading === "ticket" ? "Criando..." : "Novo ticket aberto"}
              </div>
            </div>
          </Button>

          <Button
            onClick={simulatePlanExpiry}
            disabled={loading === "plan"}
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
            variant="outline"
          >
            <AlertTriangle className="h-6 w-6 text-orange-600" />
            <div className="text-center">
              <div className="font-medium">Simular Vencimento</div>
              <div className="text-xs text-muted-foreground">
                {loading === "plan" ? "Criando..." : "Plano expirando"}
              </div>
            </div>
          </Button>

          <Button
            onClick={simulateCampaign}
            disabled={loading === "campaign"}
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent"
            variant="outline"
          >
            <Megaphone className="h-6 w-6 text-purple-600" />
            <div className="text-center">
              <div className="font-medium">Simular Campanha</div>
              <div className="text-xs text-muted-foreground">
                {loading === "campaign" ? "Criando..." : "Nova campanha"}
              </div>
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
