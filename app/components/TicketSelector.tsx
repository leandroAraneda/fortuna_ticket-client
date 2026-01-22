"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Minus, ShoppingCart } from 'lucide-react'

interface TicketSelectorProps {
  ticketPrice: number
  onQuantityChange: (quantity: number) => void
  maxTickets?: number
}

export default function TicketSelector({ 
  ticketPrice, 
  onQuantityChange, 
  maxTickets = 50 
}: TicketSelectorProps) {
  const [quantity, setQuantity] = useState(0)

  const updateQuantity = (newQuantity: number) => {
    const validQuantity = Math.max(0, Math.min(newQuantity, maxTickets))
    setQuantity(validQuantity)
    onQuantityChange(validQuantity)
  }

  const presetQuantities = [1, 3, 5, 10]

  return (
    <Card className="border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Selecciona tus Tickets</CardTitle>
        <p className="text-gray-600">
          Los números se asignarán automáticamente entre 1 y 500 al completar tu compra
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Botones de cantidad predefinida */}
        <div className="flex flex-wrap gap-2">
          {presetQuantities.map((preset) => (
            <Button
              key={preset}
              onClick={() => updateQuantity(preset)}
              variant="outline"
              size="sm"
              className={quantity === preset ? "bg-purple-100 border-purple-500" : ""}
            >
              {preset} Ticket{preset !== 1 ? 's' : ''}
            </Button>
          ))}
          <Button
            onClick={() => updateQuantity(0)}
            variant="outline"
            size="sm"
            className="text-red-600 border-red-300 hover:bg-red-50"
          >
            Limpiar
          </Button>
        </div>

        {/* Selector de cantidad */}
        <div className="flex items-center justify-center space-x-6">
          <Button
            onClick={() => updateQuantity(quantity - 1)}
            variant="outline"
            size="lg"
            disabled={quantity === 0}
            className="w-12 h-12"
          >
            <Minus className="h-5 w-5" />
          </Button>
          
          <div className="text-center">
            <div className="text-6xl font-bold text-purple-600 mb-2">{quantity}</div>
            <div className="text-gray-600">Ticket{quantity !== 1 ? 's' : ''}</div>
          </div>
          
          <Button
            onClick={() => updateQuantity(quantity + 1)}
            variant="outline"
            size="lg"
            disabled={quantity >= maxTickets}
            className="w-12 h-12"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Resumen */}
        {quantity > 0 && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 text-center">
            <h4 className="font-semibold text-purple-800 mb-3">Resumen de tu compra</h4>
            <div className="space-y-2 mb-4">
              <p className="text-purple-700">
                <span className="font-semibold">{quantity}</span> ticket{quantity !== 1 ? 's' : ''}
              </p>
              <p className="text-purple-700">
                Números asignados automáticamente entre <span className="font-semibold">1 y 500</span>
              </p>
              <p className="text-purple-700">
                Precio por ticket: <span className="font-semibold">${ticketPrice}</span>
              </p>
            </div>
            <div className="border-t border-purple-200 pt-4">
              <span className="text-3xl font-bold text-purple-800">
                Total: ${quantity * ticketPrice}
              </span>
            </div>
          </div>
        )}

        {/* Información adicional */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h5 className="font-semibold text-blue-800 mb-2">¿Cómo funciona?</h5>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Los números se asignan de forma completamente aleatoria</li>
            <li>• Cada número tiene las mismas probabilidades de ganar</li>
            <li>• Recibirás tus números por email tras la compra</li>
            <li>• Podrás ver el sorteo en vivo desde nuestra plataforma</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
