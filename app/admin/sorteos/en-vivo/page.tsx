"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Play, Square, Settings, Users, Eye, Calendar } from 'lucide-react'

// Página de administración para gestionar streams (opcional)
export default function AdminLiveStreams() {
  const [streamConfig, setStreamConfig] = useState({
    youtubeId: "",
    title: "",
    description: "",
    scheduledTime: "",
    isLive: false,
  })

  const [activeStreams] = useState([
    {
      id: 1,
      title: "iPhone 15 Pro Max",
      youtubeId: "jfKfPfyJRdk",
      viewers: 1247,
      status: "live",
      startTime: "20:00",
    },
    {
      id: 2,
      title: "MacBook Air M3",
      youtubeId: "dQw4w9WgXcQ",
      viewers: 0,
      status: "scheduled",
      startTime: "21:00",
    },
  ])

  const handleStartStream = (streamId: number) => {
    console.log(`Iniciando stream ${streamId}`)
    // Aquí iría la lógica para iniciar el stream
  }

  const handleStopStream = (streamId: number) => {
    console.log(`Deteniendo stream ${streamId}`)
    // Aquí iría la lógica para detener el stream
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Transmisiones en Vivo</h1>
          <p className="text-gray-600">Administra las transmisiones de YouTube para los sorteos</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Configuración de nuevo stream */}
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Configurar Nuevo Stream
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="youtubeId">ID del Video de YouTube</Label>
                <Input
                  id="youtubeId"
                  placeholder="ej: jfKfPfyJRdk"
                  value={streamConfig.youtubeId}
                  onChange={(e) => setStreamConfig({ ...streamConfig, youtubeId: e.target.value })}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Obtén el ID de la URL: youtube.com/watch?v=<strong>ID_AQUÍ</strong>
                </p>
              </div>

              <div>
                <Label htmlFor="title">Título del Sorteo</Label>
                <Input
                  id="title"
                  placeholder="ej: iPhone 15 Pro Max"
                  value={streamConfig.title}
                  onChange={(e) => setStreamConfig({ ...streamConfig, title: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Descripción del premio y sorteo..."
                  value={streamConfig.description}
                  onChange={(e) => setStreamConfig({ ...streamConfig, description: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="scheduledTime">Hora Programada</Label>
                <Input
                  id="scheduledTime"
                  type="datetime-local"
                  value={streamConfig.scheduledTime}
                  onChange={(e) => setStreamConfig({ ...streamConfig, scheduledTime: e.target.value })}
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600">
                <Play className="h-4 w-4 mr-2" />
                Programar Stream
              </Button>
            </CardContent>
          </Card>

          {/* Streams activos */}
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                Streams Activos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeStreams.map((stream) => (
                <div
                  key={stream.id}
                  className="p-4 border rounded-lg bg-gray-50 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{stream.title}</h3>
                      <Badge
                        className={
                          stream.status === "live"
                            ? "bg-red-500 text-white"
                            : "bg-yellow-500 text-white"
                        }
                      >
                        {stream.status === "live" ? "🔴 EN VIVO" : "⏰ PROGRAMADO"}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {stream.viewers} viewers
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {stream.startTime}
                        </span>
                      </div>
                      <p className="text-xs font-mono">ID: {stream.youtubeId}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {stream.status === "live" ? (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleStopStream(stream.id)}
                      >
                        <Square className="h-3 w-3 mr-1" />
                        Detener
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleStartStream(stream.id)}
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Iniciar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Vista previa del embed */}
        {streamConfig.youtubeId && (
          <Card className="mt-8 border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Vista Previa del Stream</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${streamConfig.youtubeId}?controls=1&rel=0&modestbranding=1`}
                  title="Vista Previa"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
