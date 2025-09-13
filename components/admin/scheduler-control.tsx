"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Square, RefreshCw } from "lucide-react"

interface SchedulerStatus {
  isRunning: boolean
  intervalId: boolean
}

export function SchedulerControl() {
  const [status, setStatus] = useState<SchedulerStatus | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchStatus()
  }, [])

  const fetchStatus = async () => {
    try {
      const response = await fetch("/api/scheduler/status")
      const data = await response.json()
      setStatus(data.scheduler)
    } catch (error) {
      console.error("Error fetching scheduler status:", error)
    }
  }

  const startScheduler = async () => {
    setLoading(true)
    try {
      await fetch("/api/scheduler/start", { method: "POST" })
      await fetchStatus()
    } catch (error) {
      console.error("Error starting scheduler:", error)
    } finally {
      setLoading(false)
    }
  }

  const stopScheduler = async () => {
    setLoading(true)
    try {
      await fetch("/api/scheduler/stop", { method: "POST" })
      await fetchStatus()
    } catch (error) {
      console.error("Error stopping scheduler:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Controle do Scheduler
          <Badge variant={status?.isRunning ? "default" : "secondary"}>{status?.isRunning ? "Ativo" : "Inativo"}</Badge>
        </CardTitle>
        <CardDescription>Gerencie o sistema de agendamento de notificações</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Button onClick={startScheduler} disabled={loading || status?.isRunning} variant="default" size="sm">
            <Play className="h-4 w-4 mr-2" />
            Iniciar
          </Button>

          <Button onClick={stopScheduler} disabled={loading || !status?.isRunning} variant="destructive" size="sm">
            <Square className="h-4 w-4 mr-2" />
            Parar
          </Button>

          <Button onClick={fetchStatus} disabled={loading} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
        </div>

        {status && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="text-sm space-y-1">
              <div>
                Status: <span className="font-medium">{status.isRunning ? "Executando" : "Parado"}</span>
              </div>
              <div>
                Interval ID: <span className="font-medium">{status.intervalId ? "Ativo" : "Inativo"}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
