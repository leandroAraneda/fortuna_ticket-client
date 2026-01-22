import { ShoppingCart, CreditCard, Trophy, Gift } from "lucide-react"
import Link from "next/link"

export default function HowItWorks() {
  const steps = [
    {
      icon: ShoppingCart,
      title: "Selecciona tu sorteo",
      description:
        "Explora nuestros emocionantes sorteos y elige el que más te guste. Cada sorteo tiene premios increíbles esperándote.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: CreditCard,
      title: "Compra tu ticket",
      description:
        "Una vez selecciones tu sorteo, completa tu compra de forma segura.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Trophy,
      title: "Espera el sorteo",
      description:
        "Mantente atento a la fecha del sorteo. En el email de confirmación de tu compra encontrarás todos los detalles.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Gift,
      title: "¡Recibe tu premio!",
      description:
        "Si tu número es el ganador, te contactaremos inmediatamente para coordinar la entrega de tu premio.",
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ¿Cómo Funciona?
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Participar en nuestros sorteos es muy fácil. Sigue estos simples pasos y podrías ser nuestro próximo
            ganador.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-purple-200 to-blue-200 transform -translate-x-1/2"></div>
              )}

              <div
                className={`bg-gradient-to-r ${step.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10`}
              >
                <step.icon className="h-10 w-10 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">¿Listo para comenzar?</h3>
            <p className="text-gray-600 mb-6">
              Únete a los participantes que ya han ganado increíbles premios. Tu próxima gran oportunidad te está
              esperando.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/raffles">
                <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Explorar Sorteos
                </button>
              </Link>
              <Link href="/winners">
                <button className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                  Ver Ganadores
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
