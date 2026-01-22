"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { formatCLP } from "@/utils/formats"
import { BlocksRenderer } from "@strapi/blocks-react-renderer"
import { generateUUID } from "@/lib/uuid"

import {
  Clock,
  Truck,
  ArrowLeft,
  ShoppingCart,
  Play,
  Minus,
  Plus,
} from "lucide-react"
import ValidationModal from "./ValidationModal"
import { validateNumbers, cancelReservation } from "@/lib/numberValidation"

interface RaffleData {
  id: number
  title: string
  description: any
  longDescription: any
  image: string
  images: string[]
  prize: string
  ticketPrice: number
  totalTickets: number
  soldTickets: number
  availableNumbers: number[]
  draw_date_time: string
  status: string
  features: string[]
}

export default function RaffleDetail({ raffle }: { raffle: RaffleData }) {
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([])
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const sessionId = useRef<string>(generateUUID())

  // Estados para el modal de validación
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isValidating, setIsValidating] = useState(false)
  const [validationResult, setValidationResult] = useState<{
    type: "success" | "insufficient" | "unavailable" | null
    available?: number
    numbers?: string[]
    title: string
    message: string
    secondMessage?: string
  }>({
    type: null,
    title: "",
    message: ""
  })

  // Función para procesar URLs de imágenes a través del proxy
  const getProxiedImageUrl = (imageUrl: string) => {
    if (!imageUrl) return "/placeholder.svg";

    if (imageUrl.startsWith('http')) {
      return `/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
    }

    const fullUrl = `${process.env.NEXT_PUBLIC_STRAPI_HOST || 'http://localhost:1337'}${imageUrl}`;
    return `/api/image-proxy?url=${encodeURIComponent(fullUrl)}`;
  };

  const handleMouseDown = (action: 'increment' | 'decrement') => {
    // Ejecutar acción inmediatamente
    if (action === 'increment') {
      setSelectedNumbers((prev) => prev.length < 10 ? [...prev, 0] : prev)
    } else {
      setSelectedNumbers((prev) => (prev.length > 0 ? prev.slice(0, -1) : []))
    }

    // Iniciar el retraso antes de comenzar el incremento rápido
    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        if (action === 'increment') {
          setSelectedNumbers((prev) => prev.length < 10 ? [...prev, 0] : prev)
        } else {
          setSelectedNumbers((prev) => (prev.length > 0 ? prev.slice(0, -1) : []))
        }
      }, 100) // Incrementar/decrementar cada 100ms
    }, 500) // Esperar 500ms antes de comenzar el incremento rápido
  }

  const handleMouseUp = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // Función para validar la disponibilidad de números
  const numbersValidation = async (quantity: number): Promise<{
    type: "success" | "insufficient" | "unavailable"
    available?: number
    numbers?: string[]
    title: string,
    message: string,
    secondMessage?: string
  }> => {
    const numerValidationResult = await validateNumbers(raffle.id, quantity, sessionId.current)

    // Normalizar conteo y lista de números según la respuesta de la API
    const availableCount = numerValidationResult.availableCount ?? numerValidationResult.availableQuantity ?? (numerValidationResult.numbersAvailable ? numerValidationResult.numbersAvailable.length : 0)
    const availableNumbers: string[] | undefined = numerValidationResult.numbersAvailable ?? undefined
    const apiMessage: string | undefined = numerValidationResult.message ?? undefined

    // Caso 1: Success - disponibilidad completa
    if (numerValidationResult.available && !numerValidationResult.partialAvailability) {
      return {
        type: "success",
        title: "¡Disponibilidad confirmada!",
        message: apiMessage ?? 'Existe disponibilidad de números.'
      }
    }

    // Caso 2: Insufficient - hay algunos números pero no suficientes (partialAvailability)
    if (numerValidationResult.available && numerValidationResult.partialAvailability) {
      if (availableCount > 0) {
        return {
          type: "insufficient",
          available: availableCount,
          numbers: availableNumbers,
          title: "Disponibilidad limitada",
          message: apiMessage ?? `No hay suficientes números disponibles.`
        }
      }
    }

    // Caso 3: Sin números disponibles
    if (!numerValidationResult.available && availableCount === 0) {
      return {
        type: "unavailable",
        title: "Sin números disponibles",
        message: apiMessage ?? "Actualmente no hay números disponibles para este sorteo. Todos los números han sido vendidos.",
        secondMessage: "Te recomendamos revisar otros sorteos activos."
      }
    }

    // Fallback en caso de respuesta inesperada
    return {
      type: "unavailable",
      title: "Error de validación",
      message: "Ocurrió un error al validar la disponibilidad. Por favor, intenta nuevamente."
    }
  }

  // Manejar click en Comprar Ahora
  const handlePurchaseClick = async () => {
    setIsModalOpen(true)
    setIsValidating(true)
    setValidationResult({ type: null, title: "", message: "" })

    try {
      const result = await numbersValidation(selectedNumbers.length)
      setValidationResult(result)
    } catch (error) {
      console.error('Error validating purchase:', error)
      setValidationResult({
        type: "unavailable",
        title: "Error de validación",
        message: "Ocurrió un error al validar la disponibilidad. Por favor, intenta nuevamente."
      })
    } finally {
      setIsValidating(false)
    }
  }

  // Proceder a la compra después de confirmar
  const handleProceedToPurchase = () => {
    // Generar UUID solo cuando se confirma la compra
    // const reservationId = generateUUID()
    router.push(`/purchase?raffle=${raffle.id}&quantity=${selectedNumbers.length}&sessionId=${sessionId.current}`)
  }

  // Cerrar modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setValidationResult({ type: null, title: "", message: "" })
  }

  // Cancelar reserva de números
  const handleCancelReservation = async () => {
    try {
      await cancelReservation(raffle.id, sessionId.current)
      console.log('Reserva cancelada exitosamente')
    } catch (error) {
      console.error('Error al cancelar reserva:', error)
    }
  }

  // Reintentar validación
  const handleRetry = () => {
    handlePurchaseClick()
  }

  // Ajustar cantidad y proceder con la compra
  const handleAdjustQuantity = (newQuantity: number) => {
    setSelectedNumbers(Array(newQuantity).fill(0))
    handleCloseModal()
    // Generar UUID solo cuando se procede a la compra
    // const reservationId = generateUUID()
    router.push(`/purchase?raffle=${raffle.id}&quantity=${newQuantity}&sessionId=${sessionId.current}`)
  }

  // Valores calculados y formateados
  const formattedTicketPrice = formatCLP(raffle.ticketPrice)
  const totalPrice = selectedNumbers.length * raffle.ticketPrice
  const formattedTotalPrice = formatCLP(totalPrice)
  const soldPercentage = raffle.totalTickets > 0
    ? Math.round(((raffle.soldTickets ?? 0) / raffle.totalTickets) * 100)
    : 0
  const soldPercentageWidth = raffle.totalTickets > 0
    ? ((raffle.soldTickets ?? 0) / raffle.totalTickets) * 100
    : 0
  const minNumberFormatted = String(1).padStart(String(raffle.totalTickets).length, '0')
  const maxNumber = raffle.totalTickets
  const formattedDrawDate = raffle.draw_date_time
    ? new Date(raffle.draw_date_time).toLocaleDateString()
    : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al inicio
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
              <Image
                src={getProxiedImageUrl(raffle.images[selectedImage])}
                alt={raffle.title}
                width={600}
                height={600}
                className="w-full h-full object-cover"
                unoptimized={true}
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.svg';
                }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {raffle.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? "border-purple-500" : "border-gray-200 hover:border-gray-300"
                    }`}
                >
                  <Image
                    src={getProxiedImageUrl(image)}
                    alt={`${raffle.title} ${index + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                    unoptimized={true}
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Raffle information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">Activo</Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{raffle.title}</h1>

              <div className="text-xl text-gray-600 mb-4">
                <BlocksRenderer content={raffle.description} />
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{raffle.prize}</div>
                  <div className="text-gray-600">Valor Estimado del Premio</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">${formattedTicketPrice}</div>
                  <div className="text-gray-600">Valor por Ticket</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    Fecha de Sorteo
                  </span>
                  {formattedDrawDate ? (
                    <span className="bg-yellow-500 text-white font-semibold px-2 py-0.5 rounded">
                      {formattedDrawDate}
                    </span>
                  ) : (
                    <Badge className="bg-yellow-500 text-white font-semibold px-2 py-0.5 rounded">
                      Por Definir
                    </Badge>
                  )}
                </div>

                <div>
                  <div className="bg-gray-200 rounded-full h-3 mb-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${soldPercentageWidth}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 text-center">
                    {soldPercentage}% vendido
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex items-center text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                <Truck className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Envío Gratis</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product features */}
        <Card className="mb-8 border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Características del Premio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {raffle.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ticket quantity selection */}
        <Card className="mb-8 border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Compra tus Tickets</CardTitle>
            <p className="text-gray-600">
              Selecciona cuántos tickets quieres comprar. Los números se asignarán de forma aleatoria entre los disponibles (no vendidos), en un rango entre {minNumberFormatted} y {maxNumber}.
            </p>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 mb-6">
                <Button onClick={() => setSelectedNumbers(Array(1).fill(0))} variant="outline" size="sm">
                  1 Ticket
                </Button>
                <Button onClick={() => setSelectedNumbers(Array(3).fill(0))} variant="outline" size="sm">
                  3 Tickets
                </Button>
                <Button onClick={() => setSelectedNumbers(Array(5).fill(0))} variant="outline" size="sm">
                  5 Tickets
                </Button>
                <Button onClick={() => setSelectedNumbers(Array(10).fill(0))} variant="outline" size="sm">
                  10 Tickets
                </Button>
                <Button
                  onClick={() => setSelectedNumbers([])}
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  Limpiar
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-4 mb-6">
                <Button
                  onMouseDown={() => handleMouseDown('decrement')}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={() => handleMouseDown('decrement')}
                  onTouchEnd={handleMouseUp}
                  variant="outline"
                  size="lg"
                  disabled={selectedNumbers.length === 0}
                >
                  <Minus className="h-5 w-5" />
                </Button>

                <div className="text-center">
                  <div className="text-6xl font-bold text-purple-600 mb-2">{selectedNumbers.length}</div>
                  <div className="text-gray-600">Ticket{selectedNumbers.length !== 1 ? "s" : ""}</div>
                </div>

                <Button
                  onMouseDown={() => handleMouseDown('increment')}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={() => handleMouseDown('increment')}
                  onTouchEnd={handleMouseUp}
                  variant="outline"
                  size="lg"
                  disabled={selectedNumbers.length >= 10}
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>

              {selectedNumbers.length > 0 && (
                <div className="bg-purple-50 rounded-lg p-6 text-center mb-6">
                  <h4 className="font-semibold text-purple-800 mb-3">Resumen de tu compra:</h4>
                  <div className="space-y-2 mb-4">
                    <p className="text-purple-700">
                      Se asignarán <span className="font-semibold">{selectedNumbers.length} números únicos</span>{" "}
                      automáticamente
                    </p>
                    <p className="text-purple-700">Los números se revelarán al confirmar tu compra</p>
                    <p className="text-purple-700">
                      Precio por ticket: <span className="font-semibold">${formattedTicketPrice}</span>
                    </p>
                  </div>
                  <div className="border-t border-purple-200 pt-4">
                    <span className="text-3xl font-bold text-purple-800">
                      Total: ${formattedTotalPrice}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Button
                size="lg"
                className={`w-full text-lg py-4 ${selectedNumbers.length > 0
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
                  }`}
                disabled={selectedNumbers.length === 0}
                onClick={handlePurchaseClick}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {selectedNumbers.length > 0
                  ? `Comprar Ahora - $${formattedTotalPrice}`
                  : "Selecciona la cantidad de tickets"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {raffle.status === "active" && (
          <Link href={`/raffle/${raffle.id}/live`} className="w-full">
            <Button
              size="lg"
              variant="outline"
              className="w-full text-lg py-4 border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
            >
              <Play className="h-5 w-5 mr-2" />
              Ver Sorteo en Vivo
            </Button>
          </Link>
        )}

        {/* Modal de validación */}
        <ValidationModal
          isOpen={isModalOpen}
          isValidating={isValidating}
          result={validationResult}
          quantity={selectedNumbers.length}
          onClose={handleCloseModal}
          onCancel={handleCancelReservation}
          onAdjustQuantity={handleAdjustQuantity}
          onProceedToPurchase={handleProceedToPurchase}
        />
      </div>
    </div>
  )
}
