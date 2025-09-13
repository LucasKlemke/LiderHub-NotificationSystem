"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, Send } from "lucide-react"

export function ScheduledCampaigns() {
  const [loading, setLoading] = useState(false)

  const handleScheduleCampaign = async (formData: FormData) => {
    setLoading(true)
    try {
      const title = formData.get("title") as string
      const message = formData.get("message") as string
      const scheduledDate = formData.get("scheduledDate") as string
      const scheduledTime = formData.get("scheduledTime") as string

      if (!title || !message || !scheduledDate || !scheduledTime) {
        alert("Todos os campos são obrigatórios")
        return
      }

      const scheduledAt = new Date(`${scheduledDate}T${scheduledTime}`)

      if (scheduledAt <= new Date()) {
        alert("A data/hora deve ser no futuro")
        return
      }

      const response = await fetch("/api/events/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          message,
          scheduledAt: scheduledAt.toISOString(),
          campaignId: `scheduled_${Date.now()}`,
          link: "/campaigns",
        }),
      })

      if (response.ok) {
        alert("Campanha agendada com sucesso!")
        const form = document.getElementById("schedule-form") as HTMLFormElement
        form?.reset()
      } else {
        alert("Erro ao agendar campanha")
      }
    } catch (error) {
      console.error("Error scheduling campaign:", error)
      alert("Erro ao agendar campanha")
    } finally {
      setLoading(false)
    }
  }

  const scheduleQuickCampaign = async (hours: number) => {
    setLoading(true)
    try {
      const scheduledAt = new Date()
      scheduledAt.setHours(scheduledAt.getHours() + hours)

      const campaigns = [
        {
          title: "Lembrete de produtividade",
          message: "Que tal fazer uma pausa e organizar suas tarefas?",
        },
        {
          title: "Dica do dia",
          message: "Use atalhos de teclado para ser mais produtivo!",
        },
        {
          title: "Novidades da semana",
          message: "Confira as últimas atualizações do sistema",
        },
      ]

      const campaign = campaigns[Math.floor(Math.random() * campaigns.length)]

      await fetch("/api/events/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...campaign,
          scheduledAt: scheduledAt.toISOString(),
          campaignId: `quick_${Date.now()}`,
          link: "/campaigns",
        }),
      })

      alert(`Campanha agendada para ${hours}h a partir de agora!`)
    } catch (error) {
      console.error("Error scheduling quick campaign:", error)
      alert("Erro ao agendar campanha")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Quick Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Agendamento Rápido</CardTitle>
          <CardDescription>Agende campanhas para teste em poucos cliques</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button onClick={() => scheduleQuickCampaign(1)} disabled={loading} variant="outline" size="sm">
              <Clock className="h-4 w-4 mr-2" />
              +1h
            </Button>
            <Button onClick={() => scheduleQuickCampaign(2)} disabled={loading} variant="outline" size="sm">
              <Clock className="h-4 w-4 mr-2" />
              +2h
            </Button>
            <Button onClick={() => scheduleQuickCampaign(24)} disabled={loading} variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              +1 dia
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Custom Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Agendar Campanha Personalizada</CardTitle>
          <CardDescription>Configure uma campanha para ser enviada em data/hora específica</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="schedule-form" action={handleScheduleCampaign} className="space-y-4">
            <div>
              <Label htmlFor="title">Título da Campanha</Label>
              <Input id="title" name="title" placeholder="Ex: Oferta especial de fim de semana" required />
            </div>

            <div>
              <Label htmlFor="message">Mensagem</Label>
              <Textarea id="message" name="message" placeholder="Descreva o conteúdo da campanha..." required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="scheduledDate">Data</Label>
                <Input
                  id="scheduledDate"
                  name="scheduledDate"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div>
                <Label htmlFor="scheduledTime">Horário</Label>
                <Input id="scheduledTime" name="scheduledTime" type="time" required />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              <Send className="h-4 w-4 mr-2" />
              {loading ? "Agendando..." : "Agendar Campanha"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
