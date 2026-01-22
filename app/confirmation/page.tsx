"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Download, Mail, Home, Share2 } from "lucide-react"

export default function ConfirmationPage() {
  const [orderData, setOrderData] = useState<any>(null)
  const [isCartOrder, setIsCartOrder] = useState(false)

  useEffect(() => {
    const savedOrder = localStorage.getItem("lastOrder")
    if (savedOrder) {
      const order = JSON.parse(savedOrder)
      setOrderData(order)
      // Detect if it's a cart purchase (has items array) or individual
      setIsCartOrder(!!order.items)
    }
  }, [])

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">No se encontró información de la compra</h1>
          <Link href="/">
            <Button>Volver al inicio</Button>
          </Link>
        </div>
      </div>
    )
  }

  const orderNumber = `TZ${Date.now().toString().slice(-6)}`

  // Add function to generate and download receipt
  const downloadReceipt = () => {
    if (!orderData) return

    let numbersSection = ""
    if (isCartOrder) {
      numbersSection = orderData.items.map((item: any) => `${item.title}: ${item.numbers.join(", ")}`).join("\n")
    } else {
      numbersSection = orderData.numbers ? orderData.numbers.join(", ") : "No disponible"
    }

    const receiptContent = `
COMPROBANTE DE COMPRA - TICKETAZO
=================================

Número de Orden: ${orderNumber}
Fecha: ${new Date(orderData.date).toLocaleDateString("es-ES")}

DETALLES DEL SORTEO:
${isCartOrder
        ? `- Sorteos múltiples (${orderData.items.length})
- Tickets a la Venta: ${orderData.totalTickets}`
        : `- Sorteo: ${orderData.raffle === "1" ? "iPhone 15 Pro Max" : "Sorteo"}
- Cantidad de tickets: ${orderData.quantity || orderData.numbers?.length || 0}`
      }
- Total pagado: $${orderData.total}

NÚMEROS ASIGNADOS:
${numbersSection}

DATOS DEL CLIENTE:
- Nombre: ${orderData.customer.firstName} ${orderData.customer.lastName}
- Email: ${orderData.customer.email}
- Teléfono: ${orderData.customer.phone}

¡Gracias por participar en Ticketazo!
Conserva este comprobante como prueba de tu participación.

www.ticketazo.com
  `

    // Create and download file
    const blob = new Blob([receiptContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `comprobante-${orderNumber}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-8">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">¡Compra Confirmada!</h1>
          <p className="text-gray-600">Tu participación en el sorteo ha sido registrada exitosamente</p>
        </div>

        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-center">Detalles de tu Compra</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg inline-block">
                <span className="text-sm">Número de Orden</span>
                <div className="text-xl font-bold">{orderNumber}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Información del Sorteo</h3>
                {isCartOrder ? (
                  <div>
                    <p className="text-sm text-gray-600">{orderData.items.length} sorteo(s)</p>
                    <p className="text-sm text-gray-600">Compra múltiple</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600">Sorteo #{orderData.raffle}</p>
                    <p className="text-sm text-gray-600">iPhone 15 Pro Max</p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Tus Números</h3>
                {isCartOrder ? (
                  <div className="space-y-2">
                    {orderData.items.map((item: any, index: number) => (
                      <div key={index}>
                        <p className="text-xs font-semibold text-gray-700">{item.title}:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.numbers.map((number: number) => (
                            <span
                              key={number}
                              className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold"
                            >
                              {number}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {orderData.numbers.map((number: number) => (
                      <span key={number} className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        {number}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Tickets comprados:</span>
                <span className="font-semibold">{isCartOrder ? orderData.totalTickets : orderData.numbers.length}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Total pagado:</span>
                <span className="font-semibold text-green-600">${orderData.total}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Fecha de compra:</span>
                <span className="font-semibold">{new Date(orderData.date).toLocaleDateString("es-ES")}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">¿Qué sigue ahora?</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Recibirás un email de confirmación en los próximos minutos</li>
                <li>• Te notificaremos por email cuando se realice el sorteo</li>
                <li>• Si resultas ganador, te contactaremos inmediatamente</li>
                <li>• Puedes verificar el estado de tu participación en tu cuenta</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Button
            variant="outline"
            className="flex items-center justify-center bg-transparent"
            onClick={downloadReceipt}
          >
            <Download className="h-4 w-4 mr-2" />
            Descargar Comprobante
          </Button>
          <Button variant="outline" className="flex items-center justify-center bg-transparent">
            <Mail className="h-4 w-4 mr-2" />
            Reenviar Email
          </Button>
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Home className="h-4 w-4 mr-2" />
                Volver al Inicio
              </Button>
            </Link>
            <Button variant="outline">
              <Share2 className="h-4 w-4 mr-2" />
              Compartir mi Participación
            </Button>
          </div>

          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-2xl">
            <img src="/images/logo-icon.png" alt="Ticketazo" className="h-12 w-auto mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">¡Buena Suerte! 🍀</h3>
            <p className="text-gray-700">
              Tu participación ha sido confirmada. El sorteo se realizará en la fecha programada y podrás seguir el
              proceso en vivo desde nuestra página web.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
