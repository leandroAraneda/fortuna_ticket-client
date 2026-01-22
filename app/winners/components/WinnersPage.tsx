"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Trophy, Calendar, Gift, Search, Star, MapPin, ArrowLeft, Download, Share2 } from "lucide-react"

// Sample winners data
const winnersData = [
  {
    id: 1,
    name: "Carlos López",
    email: "carlos@email.com",
    city: "Madrid, España",
    prize: "iPhone 15 Pro Max",
    prizeValue: "$1,199",
    winningNumber: 42,
    drawDate: "2024-02-15",
    raffleTitle: "iPhone 15 Pro Max",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "¡No puedo creer que haya ganado! Siempre había querido el último iPhone y ahora lo tengo gracias a Ticketazo. El proceso fue súper fácil y transparente.",
    verified: true,
    deliveryStatus: "delivered",
  },
  {
    id: 2,
    name: "María García",
    email: "maria@email.com",
    city: "Barcelona, España",
    prize: "MacBook Air M3",
    prizeValue: "$1,499",
    winningNumber: 23,
    drawDate: "2024-02-10",
    raffleTitle: "MacBook Air M3",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "Increíble experiencia. El sorteo fue completamente transparente y recibí mi MacBook en perfectas condiciones. ¡Recomiendo Ticketazo al 100%!",
    verified: true,
    deliveryStatus: "delivered",
  },
  {
    id: 3,
    name: "Ana Martínez",
    email: "ana@email.com",
    city: "Valencia, España",
    prize: "PlayStation 5 + Juegos",
    prizeValue: "$799",
    winningNumber: 67,
    drawDate: "2024-02-08",
    raffleTitle: "PlayStation 5 + Juegos",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "Mi hijo está súper feliz con la PS5. El sorteo fue emocionante y todo el proceso muy profesional. ¡Gracias Ticketazo!",
    verified: true,
    deliveryStatus: "delivered",
  },
  {
    id: 4,
    name: "Luis Rodríguez",
    email: "luis@email.com",
    city: "Sevilla, España",
    prize: "Tesla Model 3",
    prizeValue: "$45,000",
    winningNumber: 156,
    drawDate: "2024-01-28",
    raffleTitle: "Tesla Model 3",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "¡Gané un Tesla! Aún no me lo creo. El equipo de Ticketazo me ayudó con todos los trámites. Una experiencia increíble de principio a fin.",
    verified: true,
    deliveryStatus: "delivered",
  },
  {
    id: 5,
    name: "Sofia Hernández",
    email: "sofia@email.com",
    city: "Bilbao, España",
    prize: "iPad Pro + Apple Pencil",
    prizeValue: "$1,299",
    winningNumber: 89,
    drawDate: "2024-01-25",
    raffleTitle: "iPad Pro + Apple Pencil",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "Como diseñadora, el iPad Pro era mi sueño. Ganar este sorteo cambió mi forma de trabajar. ¡Mil gracias!",
    verified: true,
    deliveryStatus: "delivered",
  },
  {
    id: 6,
    name: "David Ruiz",
    email: "david@email.com",
    city: "Zaragoza, España",
    prize: "Nintendo Switch OLED",
    prizeValue: "$349",
    winningNumber: 34,
    drawDate: "2024-01-20",
    raffleTitle: "Nintendo Switch OLED",
    image: "/placeholder.svg?height=300&width=400",
    testimonial:
      "¡Mi primera vez participando y gané! La Switch es perfecta para jugar en familia. Proceso súper transparente.",
    verified: true,
    deliveryStatus: "delivered",
  },
]

const statsData = [
  { label: "Total Ganadores", value: "1,247", icon: Trophy, color: "from-yellow-500 to-orange-500" },
  { label: "Premios Entregados", value: "$2.5M", icon: Gift, color: "from-green-500 to-emerald-500" },
  { label: "Sorteos Realizados", value: "156", icon: Calendar, color: "from-blue-500 to-cyan-500" },
  { label: "Satisfacción", value: "99.8%", icon: Star, color: "from-purple-500 to-pink-500" },
]

export default function WinnersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filteredWinners = winnersData.filter((winner) => {
    const matchesSearch =
      winner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      winner.prize.toLowerCase().includes(searchTerm.toLowerCase()) ||
      winner.city.toLowerCase().includes(searchTerm.toLowerCase())

    if (selectedFilter === "all") return matchesSearch
    if (selectedFilter === "recent") {
      const winDate = new Date(winner.drawDate)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return matchesSearch && winDate >= thirtyDaysAgo
    }
    if (selectedFilter === "high-value") {
      const value = Number.parseInt(winner.prizeValue.replace(/[$,]/g, ""))
      return matchesSearch && value >= 1000
    }

    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al inicio
          </Link>

          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img src="/images/logo-icon.png" alt="Ticketazo" className="h-20 w-auto" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Nuestros Ganadores
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conoce las historias de éxito de nuestros ganadores. Cada sorteo es una nueva oportunidad de cambiar
              vidas.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {statsData.map((stat, index) => (
            <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="pt-6">
                <div
                  className={`bg-gradient-to-r ${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and search */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por nombre, premio o ciudad..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant={selectedFilter === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter("all")}
                  className={selectedFilter === "all" ? "bg-gradient-to-r from-purple-600 to-blue-600" : ""}
                >
                  Todos
                </Button>
                <Button
                  variant={selectedFilter === "recent" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter("recent")}
                  className={selectedFilter === "recent" ? "bg-gradient-to-r from-purple-600 to-blue-600" : ""}
                >
                  Recientes
                </Button>
                <Button
                  variant={selectedFilter === "high-value" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter("high-value")}
                  className={selectedFilter === "high-value" ? "bg-gradient-to-r from-purple-600 to-blue-600" : ""}
                >
                  Alto Valor
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Winners list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredWinners.map((winner) => (
            <Card
              key={winner.id}
              className="border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={winner.image || "/placeholder.svg"}
                    alt={winner.prize}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {winner.prizeValue}
                  </div>
                  {winner.verified && (
                    <Badge className="absolute top-2 left-2 bg-green-500 text-white">✓ Verificado</Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{winner.name}</h3>
                  <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-bold">
                    #{winner.winningNumber}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <Gift className="h-4 w-4 mr-2" />
                    {winner.prize}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    {winner.city}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(winner.drawDate).toLocaleDateString("es-ES")}
                  </div>
                </div>

                <blockquote className="text-gray-700 text-sm italic border-l-4 border-purple-300 pl-4 mb-4">
                  "{winner.testimonial}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <Badge
                    className={`${
                      winner.deliveryStatus === "delivered"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {winner.deliveryStatus === "delivered" ? "Entregado" : "En proceso"}
                  </Badge>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Share2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <Card className="border-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <CardContent className="text-center py-12">
            <img src="/images/logo-icon.png" alt="Ticketazo" className="h-16 w-auto mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">¿Serás el Próximo Ganador?</h2>
            <p className="text-xl mb-8 opacity-90">
              Únete a nuestra comunidad de ganadores. Tu historia de éxito podría ser la siguiente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  <Gift className="h-5 w-5 mr-2" />
                  Ver Sorteos Activos
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                <Download className="h-5 w-5 mr-2" />
                Descargar Certificados
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured testimonials */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Lo que Dicen Nuestros Ganadores
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    CL
                  </div>
                  <div>
                    <h4 className="font-semibold">Carlos López</h4>
                    <p className="text-sm text-gray-600">Ganador iPhone 15 Pro Max</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 italic">
                  "El proceso fue completamente transparente. Pude ver el sorteo en vivo y cuando salió mi número no lo
                  podía creer. El equipo de Ticketazo me ayudó con todo el proceso de entrega."
                </blockquote>
                <div className="flex text-yellow-500 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    MG
                  </div>
                  <div>
                    <h4 className="font-semibold">María García</h4>
                    <p className="text-sm text-gray-600">Ganadora MacBook Air M3</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 italic">
                  "Increíble experiencia desde el primer momento. El sorteo en vivo me dio mucha confianza y cuando
                  gané, todo el proceso de entrega fue súper rápido y profesional."
                </blockquote>
                <div className="flex text-yellow-500 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
