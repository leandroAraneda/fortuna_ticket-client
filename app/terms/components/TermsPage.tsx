"use client"

import type React from "react"

import { useState } from "react"
import { ChevronRight, FileText, Shield, Users, CreditCard, Gift, AlertTriangle } from "lucide-react"

interface Section {
    id: string
    title: string
    icon: React.ReactNode
    content: string[]
}

const sections: Section[] = [
    {
        id: "general",
        title: "Términos Generales",
        icon: <FileText className="h-5 w-5" />,
        content: [
            "Al acceder y utilizar el sitio web de Ticketazo, usted acepta estar sujeto a estos términos y condiciones de uso.",
            "Estos términos se aplican a todo el sitio web y a cualquier correspondencia por correo electrónico entre usted y Ticketazo.",
            "Ticketazo se reserva el derecho de cambiar estos términos en cualquier momento sin previo aviso.",
            "Es su responsabilidad revisar periódicamente estos términos para estar al tanto de cualquier cambio.",
            "El uso continuado del sitio web después de la publicación de cambios constituye su aceptación de dichos cambios.",
        ],
    },
    {
        id: "eligibility",
        title: "Elegibilidad y Registro",
        icon: <Users className="h-5 w-5" />,
        content: [
            "Debe ser mayor de 18 años para participar en nuestros sorteos.",
            "Debe proporcionar información precisa y completa durante el registro.",
            "Es responsable de mantener la confidencialidad de su cuenta y contraseña.",
            "Debe notificar inmediatamente cualquier uso no autorizado de su cuenta.",
            "Nos reservamos el derecho de suspender o cancelar cuentas que violen estos términos.",
            "Solo se permite una cuenta por persona. Las cuentas duplicadas serán canceladas.",
        ],
    },
    {
        id: "raffles",
        title: "Participación en Sorteos",
        icon: <Gift className="h-5 w-5" />,
        content: [
            "La participación en sorteos está sujeta a las reglas específicas de cada sorteo.",
            "Los números se asignan automáticamente después de la confirmación del pago.",
            "No se pueden cambiar o transferir los números una vez asignados.",
            "Los sorteos se realizan en las fechas y horarios especificados.",
            "Los resultados son finales e inapelables.",
            "Los participantes pueden cancelar su participación hasta 24 horas antes del sorteo.",
            "Los reembolsos por cancelaciones están sujetos a nuestras políticas de reembolso.",
        ],
    },
    {
        id: "payments",
        title: "Pagos y Facturación",
        icon: <CreditCard className="h-5 w-5" />,
        content: [
            "Todos los pagos deben realizarse en el momento de la compra.",
            "Aceptamos tarjetas de crédito, débito y otros métodos de pago especificados.",
            "Los precios están sujetos a cambios sin previo aviso.",
            "Todas las transacciones están sujetas a verificación de seguridad.",
            "Los reembolsos se procesarán según nuestras políticas de reembolso.",
            "Los cargos por transacciones fallidas pueden aplicarse según el método de pago.",
            "Es su responsabilidad asegurar que los datos de pago sean correctos.",
        ],
    },
    {
        id: "prizes",
        title: "Premios y Reclamación",
        icon: <Shield className="h-5 w-5" />,
        content: [
            "Los ganadores serán notificados por correo electrónico y SMS.",
            "Los premios deben reclamarse dentro de 30 días calendario.",
            "Los premios no reclamados se considerarán abandonados.",
            "Los ganadores pueden ser requeridos a proporcionar identificación.",
            "Los premios no son transferibles ni canjeables por dinero.",
            "Los impuestos sobre los premios son responsabilidad del ganador.",
            "Nos reservamos el derecho de verificar la elegibilidad de los ganadores.",
        ],
    },
    {
        id: "prohibited",
        title: "Conducta Prohibida",
        icon: <AlertTriangle className="h-5 w-5" />,
        content: [
            "Está prohibido el uso de bots, scripts o cualquier método automatizado.",
            "No se permite la creación de múltiples cuentas.",
            "Está prohibida cualquier forma de fraude o manipulación.",
            "No se permite el uso del sitio para actividades ilegales.",
            "Está prohibido interferir con el funcionamiento del sitio.",
            "No se permite el acoso o comportamiento abusivo hacia otros usuarios.",
            "Las violaciones pueden resultar en la suspensión permanente de la cuenta.",
        ],
    },
]

export default function TermsPage() {
    const [activeSection, setActiveSection] = useState("general")

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Términos y Condiciones</h1>
                    <p className="text-xl">Última actualización: 15 de enero de 2024</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Navigation Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                            <h3 className="text-lg font-semibold mb-4">Secciones</h3>
                            <nav className="space-y-2">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors ${activeSection === section.id ? "bg-purple-100 text-purple-700 font-medium" : "hover:bg-gray-100"
                                            }`}
                                    >
                                        <div className="flex items-center">
                                            {section.icon}
                                            <span className="ml-2 text-sm">{section.title}</span>
                                        </div>
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-lg shadow-md">
                            {sections.map((section) => (
                                <div key={section.id} className={`${activeSection === section.id ? "block" : "hidden"}`}>
                                    <div className="p-6 border-b">
                                        <div className="flex items-center mb-4">
                                            <div className="bg-purple-100 p-2 rounded-lg mr-3">{section.icon}</div>
                                            <h2 className="text-2xl font-bold">{section.title}</h2>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="space-y-4">
                                            {section.content.map((paragraph, index) => (
                                                <p key={index} className="text-gray-700 leading-relaxed">
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Important Notice */}
                        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                            <div className="flex items-start">
                                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-lg font-semibold text-yellow-800 mb-2">Aviso Importante</h3>
                                    <p className="text-yellow-700">
                                        Estos términos y condiciones constituyen un acuerdo legal entre usted y Ticketazo. Al utilizar
                                        nuestros servicios, usted acepta cumplir con todos los términos aquí establecidos. Si no está de
                                        acuerdo con alguno de estos términos, no debe utilizar nuestros servicios.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="mt-6 bg-gray-100 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-2">¿Preguntas sobre estos términos?</h3>
                            <p className="text-gray-600 mb-4">
                                Si tiene alguna pregunta sobre estos términos y condiciones, puede contactarnos:
                            </p>
                            <div className="space-y-2 text-sm">
                                <p>
                                    <strong>Email:</strong> legal@ticketazo.com
                                </p>
                                <p>
                                    <strong>Teléfono:</strong> +1 (555) 123-4567
                                </p>
                                <p>
                                    <strong>Dirección:</strong> 123 Lucky Street, Prize City, PC 12345
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}