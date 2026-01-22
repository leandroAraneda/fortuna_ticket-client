"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  ShoppingCart,
  CreditCard,
  Trophy,
  Gift,
  Shield,
  Users,
  Star,
  CheckCircle,
  AlertCircle,
  HelpCircle,
} from "lucide-react"

export default function HowItWorksPage() {
  const stepsData = [
    {
      icon: ShoppingCart,
      title: "1. Selecciona tu sorteo",
      description:
        "Explora nuestros emocionantes sorteos y elige el que más te guste. Cada sorteo tiene premios increíbles esperándote.",
      details: [
        "Revisa todos los sorteos disponibles",
        "Lee la descripción del premio",
        "Verifica la fecha límite",
        "Consulta el precio por ticket",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: CreditCard,
      title: "2. Compra tus tickets",
      description:
        "Elige cuántos tickets quieres comprar. Nosotros asignaremos números aleatorios entre 1 y 500 para ti.",
      details: [
        "Selecciona la cantidad de tickets",
        "Los números se asignan automáticamente",
        "Completa tus datos personales",
        "Realiza el pago de forma segura",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Trophy,
      title: "3. Espera el sorteo",
      description: "Mantente atento a la fecha del sorteo. Podrás ver la transmisión en vivo desde nuestra plataforma.",
      details: [
        "Recibe confirmación por email",
        "Guarda tus números asignados",
        "Ve la transmisión en vivo",
        "Participa en el chat durante el sorteo",
      ],
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Gift,
      title: "4. ¡Recibe tu premio!",
      description:
        "Si tu número es el ganador, te contactaremos inmediatamente para coordinar la entrega de tu premio.",
      details: [
        "Verificación inmediata del ganador",
        "Contacto directo por email y teléfono",
        "Envío gratuito a tu domicilio",
        "Soporte completo durante la entrega",
      ],
      color: "from-purple-500 to-pink-500",
    },
  ]

  const faqsData = [
    {
      question: "¿Cómo se asignan los números?",
      answer:
        "Los números se asignan de forma completamente aleatoria entre 1 y 500 cuando compras tus tickets. Esto garantiza total equidad para todos los participantes.",
    },
    {
      question: "¿Puedo elegir mis propios números?",
      answer:
        "No, para garantizar la máxima equidad, todos los números se asignan de forma aleatoria por nuestro sistema. Esto elimina cualquier ventaja y hace que todos tengan las mismas oportunidades.",
    },
    {
      question: "¿Cómo sé si he ganado?",
      answer:
        "Te contactaremos inmediatamente por email y teléfono si resultas ganador. También puedes ver el sorteo en vivo y verificar los resultados en nuestra página de ganadores.",
    },
    {
      question: "¿Los sorteos son legales y transparentes?",
      answer:
        "Sí, todos nuestros sorteos son completamente legales y transparentes. Se realizan en vivo, son auditados por terceros y cumplimos con todas las regulaciones aplicables.",
    },
    {
      question: "¿Hay costos adicionales si gano?",
      answer:
        "No, el envío del premio es completamente gratuito. No hay costos ocultos ni tarifas adicionales. Lo único que pagas es el precio del ticket.",
    },
    {
      question: "¿Qué pasa si no reclamo mi premio?",
      answer:
        "Tienes 30 días para reclamar tu premio después del sorteo. Si no lo reclamas en ese tiempo, se realizará un nuevo sorteo entre los demás participantes.",
    },
  ]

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ¿Cómo Funciona?
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Participar en nuestros sorteos es muy fácil y completamente transparente. Sigue estos simples pasos y
              podrías ser nuestro próximo ganador.
            </p>
          </div>
        </div>

        {/* Main steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stepsData.map((step, index) => (
            <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm text-center relative overflow-hidden">
              {index < stepsData.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-8 h-0.5 bg-gradient-to-r from-purple-200 to-blue-200 transform -translate-x-4 z-10"></div>
              )}

              <CardHeader>
                <div
                  className={`bg-gradient-to-r ${step.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <ul className="text-sm text-gray-500 space-y-1">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security features */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-16">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              <Shield className="h-6 w-6 inline mr-2" />
              Garantías de Seguridad y Transparencia
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">100% Seguro</h3>
                <p className="text-gray-600 text-sm">
                  Todos los pagos están protegidos con encriptación SSL y procesados por plataformas seguras
                  certificadas.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Transparente</h3>
                <p className="text-gray-600 text-sm">
                  Todos los sorteos se realizan en vivo y son auditados por terceros independientes para garantizar la
                  equidad.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Confiable</h3>
                <p className="text-gray-600 text-sm">
                  Miles de ganadores satisfechos y una calificación promedio de 4.9/5 estrellas nos respaldan.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm mb-16">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              <HelpCircle className="h-6 w-6 inline mr-2" />
              Preguntas Frecuentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {faqsData.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <AlertCircle className="h-4 w-4 text-purple-500 mr-2" />
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 pl-6">{faq.answer}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Call to action */}
        <Card className="border-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <CardContent className="text-center py-12">
            <Trophy className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl font-bold mb-4">¿Listo para Participar?</h2>
            <p className="text-xl mb-8 opacity-90">
              Ahora que sabes cómo funciona, es hora de elegir tu sorteo favorito y comenzar a ganar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/raffles">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  <Gift className="h-5 w-5 mr-2" />
                  Ver Todos los Sorteos
                </Button>
              </Link>
              <Link href="/winners">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  <Users className="h-5 w-5 mr-2" />
                  Ver Ganadores
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
