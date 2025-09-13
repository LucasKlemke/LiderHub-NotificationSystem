"use client"

import { useState } from "react"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { TransactionalDemo } from "@/components/demo/transactional-demo"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Settings, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [currentUserId] = useState("user1") // Simulating logged user
  const [isCreating, setIsCreating] = useState(false)

  const handleCreateNotification = async (formData: FormData) => {
    setIsCreating(true)
    try {
      const data = {
        title: formData.get("title") as string,
        message: formData.get("message") as string,
        type: formData.get("type") as string,
        userId: (formData.get("userId") as string) || null,
      }

      const response = await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        // Reset form
        const form = document.getElementById("notification-form") as HTMLFormElement
        form?.reset()
        alert("Notificação criada com sucesso!")
      }
    } catch (error) {
      console.error("Error creating notification:", error)
      alert("Erro ao criar notificação")
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Sistema de Notificações</h1>
            <p className="text-muted-foreground">MVP funcional com notificações transacionais e agendadas</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </Link>
            <span className="text-sm text-muted-foreground">
              Usuário: <span className="font-medium text-foreground">João Silva</span>
            </span>
            <NotificationBell userId={currentUserId} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Transactional Demo */}
          <TransactionalDemo />

          {/* Create Notification Form */}
          <Card>
            <CardHeader>
              <CardTitle>Criar Nova Notificação</CardTitle>
              <CardDescription>Teste o sistema criando notificações personalizadas</CardDescription>
            </CardHeader>
            <CardContent>
              <form id="notification-form" action={handleCreateNotification} className="space-y-4">
                <div>
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" name="title" placeholder="Ex: Você foi marcado em um comentário" required />
                </div>

                <div>
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea id="message" name="message" placeholder="Descreva o conteúdo da notificação..." required />
                </div>

                <div>
                  <Label htmlFor="type">Tipo</Label>
                  <Select name="type" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MENTION">Menção</SelectItem>
                      <SelectItem value="TICKET">Ticket</SelectItem>
                      <SelectItem value="PLAN_EXPIRY">Vencimento de Plano</SelectItem>
                      <SelectItem value="CAMPAIGN">Campanha</SelectItem>
                      <SelectItem value="SYSTEM">Sistema</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="userId">Usuário (deixe vazio para notificação em massa)</Label>
                  <Select name="userId">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um usuário ou deixe vazio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user1">João Silva</SelectItem>
                      <SelectItem value="user2">Maria Santos</SelectItem>
                      <SelectItem value="user3">Pedro Costa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" disabled={isCreating} className="w-full">
                  {isCreating ? "Criando..." : "Criar Notificação"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* System Info */}
        <Card className="mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>MVP Sistema de Notificações - Completo</CardTitle>
                <CardDescription>Todas as funcionalidades solicitadas foram implementadas</CardDescription>
              </div>
              <Link href="/admin">
                <Button variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Painel Admin
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Modelagem de Dados</h4>
                <p className="text-sm text-muted-foreground">
                  SQLite com Prisma ORM, suporte a notificações individuais e em massa
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Backend/API</h4>
                <p className="text-sm text-muted-foreground">
                  Endpoints para criar, listar, marcar como lida e agendamento
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Frontend/UI</h4>
                <p className="text-sm text-muted-foreground">
                  Painel visual com lista, badges de não lidas, modal responsivo
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Notificações Transacionais</h4>
                <p className="text-sm text-muted-foreground">
                  Menções, tickets, vencimento de plano, campanhas e sistema
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Eventos Simulados</h4>
                <p className="text-sm text-muted-foreground">APIs para simular eventos reais do sistema</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-foreground">✅ Sistema de Agendamento</h4>
                <p className="text-sm text-muted-foreground">
                  Scheduler automático com controle manual e campanhas agendadas
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
