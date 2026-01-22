"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Clock, Users, DollarSign, Search, Filter, ArrowLeft, Play } from "lucide-react"

// Expanded raffles data
const allRafflesData = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    description: "El último iPhone con todas las características premium",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$1,199",
    ticketPrice: 25,
    totalTickets: 500,
    soldTickets: 267,
    endDate: "2024-02-15",
    status: "active",
    category: "tecnologia",
  },
  {
    id: 2,
    title: "MacBook Air M3",
    description: "La laptop más avanzada de Apple con chip M3",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$1,499",
    ticketPrice: 35,
    totalTickets: 500,
    soldTickets: 123,
    endDate: "2024-02-20",
    status: "active",
    category: "tecnologia",
  },
  {
    id: 3,
    title: "PlayStation 5 + Juegos",
    description: "Consola PS5 con 3 juegos exclusivos incluidos",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$799",
    ticketPrice: 20,
    totalTickets: 500,
    soldTickets: 389,
    endDate: "2024-02-18",
    status: "active",
    category: "gaming",
  },
  {
    id: 4,
    title: "Tesla Model 3",
    description: "Vehículo eléctrico de última generación",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$45,000",
    ticketPrice: 150,
    totalTickets: 500,
    soldTickets: 234,
    endDate: "2024-03-01",
    status: "featured",
    category: "vehiculos",
  },
  {
    id: 5,
    title: "iPad Pro + Apple Pencil",
    description: "Tablet profesional con accesorios incluidos",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$1,299",
    ticketPrice: 30,
    totalTickets: 500,
    soldTickets: 456,
    endDate: "2024-02-25",
    status: "active",
    category: "tecnologia",
  },
  {
    id: 6,
    title: "Nintendo Switch OLED",
    description: "Consola portátil con pantalla OLED mejorada",
    image: "/placeholder.svg?height=200&width=300",
    prize: "$349",
    ticketPrice: 15,
    totalTickets: 500,
    soldTickets: 234,
    endDate: "2024-02-22",
    status: "active",
    category: "gaming",
  },
]

const categoriesData = [
  { id: "all", name: "Todos", count: allRafflesData.length },
  { id: "tecnologia", name: "Tecnología", count: allRafflesData.filter((r) => r.category === "tecnologia").length },
  { id: "gaming", name: "Gaming", count: allRafflesData.filter((r) => r.category === "gaming").length },
  { id: "vehiculos", name: "Vehículos", count: allRafflesData.filter((r) => r.category === "vehiculos").length },
]

export default function RafflesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("ending-soon")

  const filteredRaffles = allRafflesData
    .filter((raffle) => {
      const matchesSearch =
        raffle.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        raffle.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || raffle.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "ending-soon":
          return new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
        case "newest":
          return b.id - a.id
        case "price-low":
          return a.ticketPrice - b.ticketPrice
        case "price-high":
          return b.ticketPrice - a.ticketPrice
        default:
          return 0
      }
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

          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Todos los Sorteos
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre todos nuestros emocionantes sorteos. Encuentra el premio perfecto para ti.
            </p>
          </div>
        </div>

        {/* Filters and search */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar sorteos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {categoriesData.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={selectedCategory === category.id ? "bg-gradient-to-r from-purple-600 to-blue-600" : ""}
                  >
                    {category.name} ({category.count})
                  </Button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
                >
                  <option value="ending-soon">Terminan pronto</option>
                  <option value="newest">Más nuevos</option>
                  <option value="price-low">Precio menor</option>
                  <option value="price-high">Precio mayor</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Raffles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredRaffles.map((raffle) => (
            <Card
              key={raffle.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-0 bg-white/80 backdrop-blur-sm"
            >
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={raffle.image || "/placeholder.svg"}
                    alt={raffle.title}
                    className="w-full h-48 object-cover"
                  />
                  {raffle.status === "featured" && (
                    <Badge className="absolute top-2 left-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                      Destacado
                    </Badge>
                  )}
                  <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-semibold">
                    {raffle.prize}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <CardTitle className="text-lg mb-2 text-gray-800">{raffle.title}</CardTitle>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{raffle.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Ticket
                    </span>
                    <span className="font-semibold text-green-600">${raffle.ticketPrice}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-gray-600">
                      <Users className="h-4 w-4 mr-1" />
                      Vendidos
                    </span>
                    <span className="font-semibold">
                      {raffle.soldTickets}/{raffle.totalTickets}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      Termina
                    </span>
                    <span className="font-semibold text-red-600">{raffle.endDate}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(raffle.soldTickets / raffle.totalTickets) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round((raffle.soldTickets / raffle.totalTickets) * 100)}% vendido
                  </p>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <div className="w-full space-y-2">
                  <Link href={`/raffle/${raffle.id}`} className="w-full">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      Participar Ahora
                    </Button>
                  </Link>
                  {raffle.status === "active" && (
                    <Link href={`/raffle/${raffle.id}/live`} className="w-full">
                      <Button
                        variant="outline"
                        className="w-full border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
                        size="sm"
                      >
                        <Play className="h-4 w-4 mr-1" />
                        Ver en Vivo
                      </Button>
                    </Link>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredRaffles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No se encontraron sorteos</h3>
            <p className="text-gray-600 mb-6">Intenta con otros términos de búsqueda o filtros</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}
            >
              Limpiar Filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
