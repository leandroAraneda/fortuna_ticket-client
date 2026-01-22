import { Button } from "@/components/ui/button"
import { Sparkles, Gift, Users } from 'lucide-react'
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative pt-7 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mt-0 mb-0">
            <img
              src="/logo-backgroundless.png"
              alt="Ticketazo Logo"
              className="hero-logo mx-auto drop-shadow-2xl"
              style={{ width: '28%', height: '60%' }}
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent">
              ¡Tu suerte te espera!
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Participa en emocionantes sorteos online y gana increíbles premios. Compra tu ticket y conviértete en el próximo ganador.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/raffles">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-8 py-3"
              >
                <Gift className="h-5 w-5 mr-2" />
                Ver Sorteos Activos
              </Button>
            </Link>
            <Link href="/winners">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-3 border-purple-300 hover:bg-purple-50 bg-transparent"
              >
                <Users className="h-5 w-5 mr-2" />
                Ver Ganadores
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Elige tu sorteo</h3>
              <p className="text-gray-600 text-sm">Selecciona entre nuestros emocionantes sorteos disponibles.</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Compra tu ticket</h3>
              <p className="text-gray-600 text-sm">Una vez selecciones tu sorteo, completa tu compra.</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">¡Gana premios!</h3>
              <p className="text-gray-600 text-sm">Espera el sorteo y conviértete en nuestro próximo ganador.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
