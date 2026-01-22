"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Search, MessageCircle, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FAQItem {
    id: number
    question: string
    answer: string
    category: string
}

const faqData: FAQItem[] = [
    {
        id: 1,
        question: "¿Cómo puedo participar en un sorteo?",
        answer:
            "Para participar en un sorteo, simplemente selecciona el sorteo que te interese, elige la cantidad de números que deseas comprar, completa tus datos y realiza el pago. Una vez confirmado el pago, recibirás tus números asignados por email.",
        category: "Participación",
    },
    {
        id: 2,
        question: "¿Cuándo se asignan los números?",
        answer:
            "Los números se asignan automáticamente después de confirmar tu compra. Recibirás un email con tus números asignados y podrás verlos en tu cuenta personal.",
        category: "Participación",
    },
    {
        id: 3,
        question: "¿Cómo se realizan los sorteos?",
        answer:
            "Todos nuestros sorteos se realizan en vivo a través de transmisión en directo. Utilizamos sistemas certificados de generación aleatoria para garantizar la transparencia y equidad del proceso.",
        category: "Sorteos",
    },
    {
        id: 4,
        question: "¿Qué métodos de pago aceptan?",
        answer:
            "Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), PayPal, transferencias bancarias y otros métodos de pago locales según tu ubicación.",
        category: "Pagos",
    },
    {
        id: 5,
        question: "¿Cómo sabré si he ganado?",
        answer:
            "Si resultas ganador, te notificaremos inmediatamente por email y SMS. También podrás ver el resultado en tu cuenta personal y en la sección de ganadores de nuestro sitio web.",
        category: "Premios",
    },
    {
        id: 6,
        question: "¿Cuánto tiempo tengo para reclamar mi premio?",
        answer:
            "Tienes 30 días calendario desde la fecha del sorteo para reclamar tu premio. Pasado este tiempo, el premio se considerará no reclamado.",
        category: "Premios",
    },
    {
        id: 7,
        question: "¿Puedo cancelar mi participación?",
        answer:
            "Las participaciones pueden cancelarse hasta 24 horas antes del sorteo. Para cancelaciones, contacta a nuestro equipo de soporte.",
        category: "Participación",
    },
    {
        id: 8,
        question: "¿Es seguro participar en los sorteos?",
        answer:
            "Sí, todos nuestros sorteos están regulados y certificados. Utilizamos tecnología de encriptación SSL para proteger tus datos y transacciones.",
        category: "Seguridad",
    },
]

const categories = ["Todos", "Participación", "Sorteos", "Pagos", "Premios", "Seguridad"]

export default function HelpPage() {
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("Todos")
    const [expandedItems, setExpandedItems] = useState<number[]>([])

    const filteredFAQs = faqData.filter((item) => {
        const matchesSearch =
            item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === "Todos" || item.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    const toggleExpanded = (id: number) => {
        setExpandedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Centro de Ayuda</h1>
                    <p className="text-xl mb-8">Encuentra respuestas a todas tus preguntas</p>

                    {/* Search Bar */}
                    <div className="max-w-2xl mx-auto relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <Input
                            type="text"
                            placeholder="Buscar en preguntas frecuentes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 py-4 text-lg bg-white text-gray-900"
                        />
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                            <h3 className="text-lg font-semibold mb-4">Categorías</h3>
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`w-full text-left px-3 py-2 rounded-md transition-colors ${selectedCategory === category ? "bg-purple-100 text-purple-700 font-medium" : "hover:bg-gray-100"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t">
                                <h3 className="text-lg font-semibold mb-4">¿Necesitas más ayuda?</h3>
                                <div className="space-y-3">
                                    <Button variant="outline" className="w-full justify-start bg-transparent">
                                        <MessageCircle className="h-4 w-4 mr-2" />
                                        Chat en Vivo
                                    </Button>
                                    <Button variant="outline" className="w-full justify-start bg-transparent">
                                        <Phone className="h-4 w-4 mr-2" />
                                        Llamar Soporte
                                    </Button>
                                    <Button variant="outline" className="w-full justify-start bg-transparent">
                                        <Mail className="h-4 w-4 mr-2" />
                                        Enviar Email
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Content */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-lg shadow-md">
                            <div className="p-6 border-b">
                                <h2 className="text-2xl font-bold">Preguntas Frecuentes</h2>
                                <p className="text-gray-600 mt-2">
                                    {filteredFAQs.length} pregunta{filteredFAQs.length !== 1 ? "s" : ""} encontrada
                                    {filteredFAQs.length !== 1 ? "s" : ""}
                                </p>
                            </div>

                            <div className="divide-y">
                                {filteredFAQs.map((item) => (
                                    <div key={item.id} className="p-6">
                                        <button
                                            onClick={() => toggleExpanded(item.id)}
                                            className="w-full flex justify-between items-center text-left"
                                        >
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.question}</h3>
                                                <span className="text-sm text-purple-600 font-medium">{item.category}</span>
                                            </div>
                                            {expandedItems.includes(item.id) ? (
                                                <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" />
                                            ) : (
                                                <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" />
                                            )}
                                        </button>

                                        {expandedItems.includes(item.id) && (
                                            <div className="mt-4 text-gray-700 leading-relaxed">{item.answer}</div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {filteredFAQs.length === 0 && (
                                <div className="p-12 text-center">
                                    <div className="text-gray-400 mb-4">
                                        <Search className="h-12 w-12 mx-auto" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron resultados</h3>
                                    <p className="text-gray-600">
                                        Intenta con otros términos de búsqueda o contacta a nuestro equipo de soporte.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
