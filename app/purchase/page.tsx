"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, CreditCard, Shield, Truck, Gift } from "lucide-react"
import { Draw } from "@/lib/interfaces/draws"

interface RaffleData {
  id: number
  title: string
  image: string
  ticketPrice: number
  totalTickets: number
}

export default function PurchasePage() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "España",
    comments: "",
  })
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptNewsletter, setAcceptNewsletter] = useState(false)
  const [raffle, setRaffle] = useState<RaffleData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const raffleId = searchParams.get("raffle")
  const quantityParam = searchParams.get("quantity")
  const quantity = quantityParam ? Number.parseInt(quantityParam) : 0

  useEffect(() => {
    const fetchRaffleData = async () => {
      if (!raffleId) {
        setError(true)
        setLoading(false)
        return
      }

      try {
        const response = await fetch("/api/draws")
        if (!response.ok) {
          throw new Error("Error al cargar los datos")
        }

        const draws: Draw[] = await response.json()
        const draw = draws.find((d: Draw) => d.id === Number.parseInt(raffleId))

        if (!draw) {
          setError(true)
          setLoading(false)
          return
        }

        setRaffle({
          id: draw.id,
          title: draw.title,
          image: (draw as any).image || "/placeholder.svg",
          ticketPrice: draw.number_price,
          totalTickets: draw.total_numbers,
        })
        setLoading(false)
      } catch (err) {
        console.error("Error fetching raffle:", err)
        setError(true)
        setLoading(false)
      }
    }

    fetchRaffleData()
  }, [raffleId])

  // Generate random numbers between 1 and totalTickets
  const generateRandomNumbers = (count: number, max: number) => {
    const numbers = []
    const usedNumbers = new Set()

    while (numbers.length < count) {
      const number = Math.floor(Math.random() * max) + 1
      if (!usedNumbers.has(number)) {
        usedNumbers.add(number)
        numbers.push(number)
      }
    }

    return numbers.sort((a, b) => a - b)
  }

  const assignedNumbers = raffle && quantity > 0 ? generateRandomNumbers(quantity, raffle.totalTickets) : []
  const totalPrice = quantity * (raffle?.ticketPrice || 0)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert("Debes aceptar los términos y condiciones")
      return
    }

    const orderData = {
      raffle: raffleId,
      quantity: quantity,
      numbers: assignedNumbers,
      total: totalPrice,
      customer: formData,
      date: new Date().toISOString(),
    }

    localStorage.setItem("lastOrder", JSON.stringify(orderData))
    window.location.href = "/confirmation"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Cargando...</h1>
          <p className="text-gray-600">Obteniendo información del sorteo.</p>
        </div>
      </div>
    )
  }

  if (error || !raffle || quantity === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Error en la compra</h1>
          <p className="text-gray-600 mb-6">No se encontraron datos válidos para procesar la compra.</p>
          <Link href="/">
            <Button>Volver al inicio</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link
            href={`/raffle/${raffleId}`}
            className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al sorteo
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Purchase form */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Información de Compra</CardTitle>
                <p className="text-gray-600">Completa tus datos para finalizar la compra</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nombre *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Apellido *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Dirección *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">Ciudad *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Código Postal *</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">País *</Label>
                      <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="comments">Comentarios adicionales</Label>
                    <Textarea
                      id="comments"
                      name="comments"
                      value={formData.comments}
                      onChange={handleInputChange}
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="terms"
                        checked={acceptTerms}
                        onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                      />
                      <Label htmlFor="terms" className="text-sm">
                        Acepto los{" "}
                        <Link href="/terms" className="text-purple-600 hover:underline">
                          términos y condiciones
                        </Link>{" "}
                        y la{" "}
                        <Link href="/privacy" className="text-purple-600 hover:underline">
                          política de privacidad
                        </Link>
                        *
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="newsletter"
                        checked={acceptNewsletter}
                        onCheckedChange={(checked) => setAcceptNewsletter(checked as boolean)}
                      />
                      <Label htmlFor="newsletter" className="text-sm">
                        Quiero recibir noticias sobre nuevos sorteos y ofertas especiales
                      </Label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg py-4"
                    disabled={!acceptTerms}
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Proceder al Pago - ${totalPrice}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Purchase summary */}
          <div className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Resumen de Compra</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={raffle.image || "/placeholder.svg"}
                    alt={raffle.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{raffle.title}</h3>
                    <p className="text-sm text-gray-600">Sorteo #{raffleId}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Números a Asignar:</h4>
                  <div className="bg-purple-50 p-4 rounded-lg mb-4">
                    <p className="text-purple-800 font-semibold text-center">
                      {quantity} números únicos se asignarán automáticamente
                    </p>
                    <p className="text-purple-600 text-sm text-center mt-2">
                      Los números se revelarán al confirmar tu compra
                    </p>
                  </div>
                  <p className="text-xs text-gray-600">Los números serán seleccionados aleatoriamente entre 1 y {raffle.totalTickets}</p>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Tickets ({quantity})</span>
                    <span>${quantity * raffle.ticketPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Comisión de servicio</span>
                    <span>$0</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-center text-green-600">
                    <Shield className="h-5 w-5 mr-2" />
                    <span className="text-sm">Compra 100% segura</span>
                  </div>
                  <div className="flex items-center text-blue-600">
                    <Truck className="h-5 w-5 mr-2" />
                    <span className="text-sm">Envío gratuito del premio</span>
                  </div>
                  <div className="flex items-center text-purple-600">
                    <Gift className="h-5 w-5 mr-2" />
                    <span className="text-sm">Garantía de entrega</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
