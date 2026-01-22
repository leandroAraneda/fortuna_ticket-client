"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, User, ShoppingBag, Settings, Eye, Download } from "lucide-react"

export default function MyAccountPage() {
  const [userData] = useState({
    name: "Juan Pérez",
    email: "juan@email.com",
    phone: "+34 123 456 789",
    address: "Calle Principal 123, Madrid, España",
    memberSince: "2023-01-15",
    totalSpent: 450,
    totalTickets: 18,
    participations: 12,
  })

  const [participationsData] = useState([
    {
      id: 1,
      title: "iPhone 15 Pro Max",
      image: "/placeholder.svg?height=100&width=100",
      numbers: [42, 156, 289],
      purchaseDate: "2024-02-10",
      drawDate: "2024-02-15",
      status: "active",
      ticketPrice: 25,
      prize: "$1,199",
    },
    {
      id: 2,
      title: "MacBook Air M3",
      image: "/placeholder.svg?height=100&width=100",
      numbers: [78, 234],
      purchaseDate: "2024-02-08",
      drawDate: "2024-02-20",
      status: "active",
      ticketPrice: 35,
      prize: "$1,499",
    },
    {
      id: 3,
      title: "PlayStation 5",
      image: "/placeholder.svg?height=100&width=100",
      numbers: [123],
      purchaseDate: "2024-01-25",
      drawDate: "2024-02-01",
      status: "completed",
      ticketPrice: 20,
      prize: "$799",
      winner: false,
    },
  ])

  const getStatusBadge = (status: string, winner?: boolean) => {
    if (status === "active") {
      return <Badge className="bg-green-500 text-white">Activo</Badge>
    }
    if (status === "completed") {
      return winner ? (
        <Badge className="bg-yellow-500 text-white">¡Ganador!</Badge>
      ) : (
        <Badge className="bg-gray-500 text-white">Finalizado</Badge>
      )
    }
    return <Badge className="bg-blue-500 text-white">Próximo</Badge>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al inicio
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar with user info */}
          <div className="lg:col-span-1">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-xl">{userData.name}</CardTitle>
                <p className="text-gray-600">{userData.email}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">{userData.totalTickets}</div>
                      <div className="text-sm text-gray-600">Tickets Comprados</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{userData.participations}</div>
                      <div className="text-sm text-gray-600">Participaciones</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">${userData.totalSpent}</div>
                      <div className="text-sm text-gray-600">Total Gastado</div>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-600">
                  <p>Miembro desde</p>
                  <p className="font-semibold">{new Date(userData.memberSince).toLocaleDateString("es-ES")}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="participations" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="participations" className="flex items-center">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Mis Participaciones
                </TabsTrigger>
                <TabsTrigger value="profile" className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Mi Perfil
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center">
                  <Settings className="h-4 w-4 mr-2" />
                  Configuración
                </TabsTrigger>
              </TabsList>

              <TabsContent value="participations" className="space-y-6">
                <Card className="border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Mis Participaciones</CardTitle>
                    <p className="text-gray-600">Revisa todos los sorteos en los que has participado</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {participationsData.map((participation) => (
                      <div key={participation.id} className="p-4 border rounded-lg bg-gray-50">
                        <div className="flex items-start space-x-4">
                          <img
                            src={participation.image || "/placeholder.svg"}
                            alt={participation.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />

                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-lg">{participation.title}</h3>
                              {getStatusBadge(participation.status, participation.winner)}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600">
                                  Premio: <span className="font-semibold text-green-600">{participation.prize}</span>
                                </p>
                                <p className="text-gray-600">
                                  Fecha de compra: {new Date(participation.purchaseDate).toLocaleDateString("es-ES")}
                                </p>
                                <p className="text-gray-600">
                                  Fecha del sorteo: {new Date(participation.drawDate).toLocaleDateString("es-ES")}
                                </p>
                              </div>
                              <div>
                                <p className="text-gray-600 mb-2">Tus números:</p>
                                <div className="flex flex-wrap gap-1">
                                  {participation.numbers.map((number) => (
                                    <span
                                      key={number}
                                      className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold"
                                    >
                                      {number}
                                    </span>
                                  ))}
                                </div>
                                <p className="text-gray-600 mt-2">
                                  Total: ${participation.numbers.length * participation.ticketPrice}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2 mt-4">
                              {participation.status === "active" && (
                                <Link href={`/raffle/${participation.id}/live`}>
                                  <Button size="sm" variant="outline">
                                    <Eye className="h-3 w-3 mr-1" />
                                    Ver en Vivo
                                  </Button>
                                </Link>
                              )}
                              <Button size="sm" variant="outline">
                                <Download className="h-3 w-3 mr-1" />
                                Descargar Comprobante
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile" className="space-y-6">
                <Card className="border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Información Personal</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <div className="p-3 bg-gray-50 rounded-lg">{userData.name}</div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <div className="p-3 bg-gray-50 rounded-lg">{userData.email}</div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                        <div className="p-3 bg-gray-50 rounded-lg">{userData.phone}</div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Miembro desde</label>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          {new Date(userData.memberSince).toLocaleDateString("es-ES")}
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                      <div className="p-3 bg-gray-50 rounded-lg">{userData.address}</div>
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      Editar Información
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card className="border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Configuración de la Cuenta</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold">Notificaciones</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Notificarme sobre nuevos sorteos</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Recordatorios de sorteos en vivo</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Resultados de mis participaciones</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold">Privacidad</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" />
                          <span>Mostrar mi nombre en la lista de ganadores</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span>Recibir ofertas especiales por email</span>
                        </label>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <Button variant="destructive">Eliminar Cuenta</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
