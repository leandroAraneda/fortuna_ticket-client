"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Users,
  Volume2,
  VolumeX,
  Maximize,
  MessageCircle,
  Send,
  Trophy,
  Gift,
  Calendar,
  Share2,
  Bell,
  Eye,
  ThumbsUp,
} from "lucide-react"
import { Input } from "@/components/ui/input"

interface LiveRaffleData {
  id: number
  title: string
  description: string
  image: string
  prize: string
  totalTickets: number
  soldTickets: number
  startTime: string
  status: string
  streamUrl: string
  youtubeId: string // YouTube video ID
  participants: Array<{
    number: number
    name: string
    email: string
  }>
  winner: { number: number; name: string } | null
}

export default function LiveStream({ raffle }: { raffle: LiveRaffleData }) {
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      user: "🎯 Ticketazo",
      message: "¡Bienvenidos al sorteo en vivo de " + raffle.title + "!",
      time: "20:00",
      isAdmin: true,
    },
    {
      id: 2,
      user: "🎯 Ticketazo",
      message: "El sorteo comenzará en unos minutos. ¡Buena suerte a todos!",
      time: "20:01",
      isAdmin: true,
    },
    { id: 3, user: "Juan123", message: "¡Que emocionante! 🎉", time: "20:02", isAdmin: false },
    { id: 4, user: "María_G", message: "¡Buena suerte a todos!", time: "20:03", isAdmin: false },
    { id: 5, user: "Carlos_L", message: "Mi número es el 23, ¡espero ganar!", time: "20:04", isAdmin: false },
    { id: 6, user: "Ana_M", message: "Primera vez que veo un sorteo en vivo 😍", time: "20:05", isAdmin: false },
  ])
  const [viewerCount, setViewerCount] = useState(1247)
  const [likes, setLikes] = useState(89)
  const [hasLiked, setHasLiked] = useState(false)
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(false)

  // Live time simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simulate viewers and real-time messages
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate viewer count changes
      setViewerCount((prev) => prev + Math.floor(Math.random() * 10) - 5)

      // Simulate occasional chat messages
      const randomMessages = [
        "¡Vamos que ya casi empieza! 🚀",
        "¿Cuándo sale el número ganador? 🤔",
        "¡Mucha suerte a todos! 🍀",
        "Este sorteo está increíble ⭐",
        "¡Que nervios! 😅",
        "¡Mi primer sorteo en vivo! 🎊",
        "Espero que salga mi número 🤞",
        "¡Gracias Ticketazo por estos sorteos! ❤️",
        "La transmisión se ve genial 📺",
        "¿Alguien más está nervioso? 😰",
      ]

      const randomUsers = [
        "SuerteDorada",
        "GanadorPro",
        "LuckyPlayer",
        "PremioHunter",
        "FortunaMax",
        "WinnerDream",
        "ChampionLuck",
        "PrizeSeeker",
        "GoldenTicket",
        "MegaWinner",
      ]

      if (Math.random() > 0.6) {
        // 40% probability every 3 seconds
        const randomUser = randomUsers[Math.floor(Math.random() * randomUsers.length)]
        const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)]

        setChatMessages((prev) => [
          ...prev.slice(-50), // Keep only last 50 messages
          {
            id: Date.now(),
            user: randomUser,
            message: randomMessage,
            time: currentTime.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
            isAdmin: false,
          },
        ])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [currentTime])

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          user: "Tú",
          message: chatMessage,
          time: currentTime.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
          isAdmin: false,
        },
      ])
      setChatMessage("")
    }
  }

  const handleLike = () => {
    if (!hasLiked) {
      setLikes((prev) => prev + 1)
      setHasLiked(true)
    }
  }

  const handleNotification = () => {
    setIsNotificationEnabled(!isNotificationEnabled)
    if (!isNotificationEnabled) {
      // Simulate notification activation
      alert("¡Notificaciones activadas! Te avisaremos cuando comience el sorteo.")
    }
  }

  const shareStream = () => {
    if (navigator.share) {
      navigator.share({
        title: `Sorteo en vivo: ${raffle.title}`,
        text: `¡Mira este increíble sorteo en vivo de ${raffle.title}!`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("¡Enlace copiado al portapapeles!")
    }
  }

  // Example YouTube ID - in production this would come from database
  const youtubeVideoId = raffle.youtubeId || "dQw4w9WgXcQ" // Example video

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link
            href={`/raffle/${raffle.id}`}
            className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al sorteo
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main video stream */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-2xl">{raffle.title}</CardTitle>
                      <Badge className="bg-red-500 text-white animate-pulse px-3 py-1">🔴 EN VIVO</Badge>
                    </div>
                    <p className="text-gray-600">{raffle.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span className="font-semibold">{viewerCount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span className="font-semibold">{likes}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="relative bg-black aspect-video">
                  {/* YouTube Embed */}
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&rel=0&modestbranding=1`}
                    title="Sorteo en Vivo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>

                  {/* Raffle info overlay */}
                  <div className="absolute top-4 left-4 bg-black/80 text-white px-4 py-2 rounded-lg">
                    <div className="text-sm font-semibold">Premio: {raffle.prize}</div>
                    <div className="text-xs opacity-90">Participantes: {raffle.soldTickets}</div>
                  </div>

                  {/* Additional controls */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="bg-black/50 text-white hover:bg-black/70"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="bg-black/50 text-white hover:bg-black/70"
                      onClick={() => document.querySelector("iframe")?.requestFullscreen()}
                    >
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Interaction controls */}
                <div className="p-4 bg-gray-50 border-t">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button
                        size="sm"
                        variant={hasLiked ? "default" : "outline"}
                        onClick={handleLike}
                        className={hasLiked ? "bg-red-500 hover:bg-red-600 text-white" : ""}
                      >
                        <ThumbsUp className="h-4 w-4 mr-2" />
                        {likes}
                      </Button>

                      <Button
                        size="sm"
                        variant={isNotificationEnabled ? "default" : "outline"}
                        onClick={handleNotification}
                        className={isNotificationEnabled ? "bg-blue-500 hover:bg-blue-600 text-white" : ""}
                      >
                        <Bell className="h-4 w-4 mr-2" />
                        {isNotificationEnabled ? "Activado" : "Notificar"}
                      </Button>

                      <Button size="sm" variant="outline" onClick={shareStream}>
                        <Share2 className="h-4 w-4 mr-2" />
                        Compartir
                      </Button>
                    </div>

                    <div className="text-sm text-gray-600">{viewerCount.toLocaleString()} espectadores</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed raffle information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                    Información del Premio
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Valor del premio:</span>
                    <span className="text-2xl font-bold text-green-600">{raffle.prize}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tickets a la Venta:</span>
                    <span className="font-semibold">{raffle.totalTickets}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tickets vendidos:</span>
                    <span className="font-semibold text-blue-600">{raffle.soldTickets}</span>
                  </div>
                  <div className="pt-2">
                    <div className="bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${(raffle.soldTickets / raffle.totalTickets) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 text-center">
                      {Math.round((raffle.soldTickets / raffle.totalTickets) * 100)}% vendido
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Calendar className="h-5 w-5 mr-2 text-purple-500" />
                    Detalles del Sorteo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Estado:</span>
                    <Badge className="bg-red-500 text-white">EN VIVO</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Hora de inicio:</span>
                    <span className="font-semibold">
                      {new Date(raffle.startTime).toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Espectadores:</span>
                    <span className="font-semibold text-red-600">{viewerCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Sorteo #:</span>
                    <span className="font-semibold">TZ-{raffle.id.toString().padStart(4, "0")}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Raffle rules */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Reglas del Sorteo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>El sorteo se realiza de forma completamente transparente en vivo</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Solo pueden participar personas mayores de 18 años</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>El ganador será contactado inmediatamente después del sorteo</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>El premio se entrega sin costo adicional</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Tiempo límite para reclamar el premio: 30 días</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Sorteo verificado y auditado por terceros</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar with chat and participants */}
          <div className="space-y-6">
            {/* Live chat */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Chat en Vivo
                  <Badge className="ml-2 bg-green-500 text-white text-xs">
                    {Math.floor(viewerCount * 0.1)} activos
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-96 overflow-y-auto p-4 space-y-3 bg-gray-50">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="text-sm">
                      <div className="flex items-start space-x-2">
                        <span
                          className={`font-semibold flex-shrink-0 ${msg.isAdmin ? "text-red-600" : "text-purple-600"}`}
                        >
                          {msg.user}:
                        </span>
                        <span className="text-gray-700 flex-1 break-words">{msg.message}</span>
                        <span className="text-xs text-gray-500 flex-shrink-0">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t bg-white">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Escribe un mensaje..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      onClick={handleSendMessage}
                      className="bg-gradient-to-r from-purple-600 to-blue-600"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Sé respetuoso y mantén un ambiente positivo</p>
                </div>
              </CardContent>
            </Card>

            {/* Participants list */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Participantes ({raffle.participants.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-64 overflow-y-auto">
                  {raffle.participants.map((participant, index) => (
                    <div
                      key={participant.number}
                      className="p-3 border-b last:border-b-0 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {participant.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{participant.name}</p>
                          <p className="text-xs text-gray-600">{participant.email}</p>
                        </div>
                      </div>
                      <div className="px-2 py-1 rounded bg-purple-100 text-purple-800 text-xs font-bold">
                        #{participant.number}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming raffles */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center">
                  <Gift className="h-5 w-5 mr-2" />
                  Próximos Sorteos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                  <h4 className="font-semibold text-sm">MacBook Air M3</h4>
                  <p className="text-xs text-gray-600">Mañana a las 20:00</p>
                  <p className="text-sm font-bold text-green-600">$1,499</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                  <h4 className="font-semibold text-sm">PlayStation 5</h4>
                  <p className="text-xs text-gray-600">Viernes a las 21:00</p>
                  <p className="text-sm font-bold text-green-600">$799</p>
                </div>
                <Link href="/">
                  <Button size="sm" variant="outline" className="w-full bg-transparent">
                    Ver Todos los Sorteos
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Button to view winners */}
        <div className="mt-8 text-center">
          <Link href="/winners">
            <Button
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold"
            >
              <Trophy className="h-5 w-5 mr-2" />
              Ver Historial de Ganadores
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
