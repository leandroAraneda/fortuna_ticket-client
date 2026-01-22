"use client"

import type React from "react"

import { useState } from "react"
import { Shield, Eye, Lock, Database, Share2, Cookie, Mail, AlertCircle } from "lucide-react"

interface PrivacySection {
    id: string
    title: string
    icon: React.ReactNode
    content: string[]
}

const privacySections: PrivacySection[] = [
    {
        id: "overview",
        title: "Resumen de Privacidad",
        icon: <Shield className="h-5 w-5" />,
        content: [
            "En Ticketazo, valoramos y respetamos su privacidad. Esta política explica cómo recopilamos, usamos y protegemos su información personal.",
            "Nos comprometemos a ser transparentes sobre nuestras prácticas de datos y a darle control sobre su información.",
            "Esta política se aplica a todos los servicios ofrecidos por Ticketazo, incluyendo nuestro sitio web y aplicaciones móviles.",
            "Al utilizar nuestros servicios, usted consiente las prácticas descritas en esta política de privacidad.",
            "Actualizamos regularmente esta política para reflejar cambios en nuestras prácticas o en las leyes aplicables.",
        ],
    },
    {
        id: "collection",
        title: "Información que Recopilamos",
        icon: <Database className="h-5 w-5" />,
        content: [
            "Información de cuenta: nombre, dirección de correo electrónico, número de teléfono y fecha de nacimiento.",
            "Información de pago: datos de tarjetas de crédito/débito y información de facturación (procesada de forma segura).",
            "Información de participación: historial de sorteos, números asignados y preferencias de juego.",
            "Información técnica: dirección IP, tipo de navegador, sistema operativo y datos de uso del sitio.",
            "Información de comunicación: correspondencia con nuestro equipo de soporte y preferencias de comunicación.",
            "Información de ubicación: datos de geolocalización para verificar elegibilidad y cumplir con regulaciones locales.",
        ],
    },
    {
        id: "usage",
        title: "Cómo Usamos su Información",
        icon: <Eye className="h-5 w-5" />,
        content: [
            "Procesar su participación en sorteos y gestionar su cuenta.",
            "Procesar pagos y prevenir fraudes o actividades sospechosas.",
            "Comunicarnos con usted sobre sorteos, resultados y actualizaciones del servicio.",
            "Personalizar su experiencia y mejorar nuestros servicios.",
            "Cumplir con obligaciones legales y regulatorias.",
            "Realizar análisis y estudios para mejorar nuestros productos y servicios.",
            "Enviar comunicaciones de marketing (solo con su consentimiento).",
        ],
    },
    {
        id: "sharing",
        title: "Compartir Información",
        icon: <Share2 className="h-5 w-5" />,
        content: [
            "No vendemos, alquilamos ni comercializamos su información personal a terceros.",
            "Podemos compartir información con proveedores de servicios que nos ayudan a operar nuestro negocio.",
            "Compartimos información cuando es requerido por ley o para proteger nuestros derechos legales.",
            "En caso de fusión o adquisición, su información puede transferirse al nuevo propietario.",
            "Podemos compartir información agregada y anonimizada para fines estadísticos.",
            "Los ganadores pueden ser anunciados públicamente según los términos del sorteo.",
            "Todos los terceros están obligados a proteger su información según nuestros estándares.",
        ],
    },
    {
        id: "security",
        title: "Seguridad de Datos",
        icon: <Lock className="h-5 w-5" />,
        content: [
            "Utilizamos encriptación SSL/TLS para proteger la transmisión de datos.",
            "Almacenamos datos en servidores seguros con acceso restringido.",
            "Implementamos controles de acceso estrictos y autenticación multifactor.",
            "Realizamos auditorías de seguridad regulares y pruebas de penetración.",
            "Los datos de pago son procesados por proveedores certificados PCI DSS.",
            "Tenemos procedimientos de respuesta a incidentes para abordar brechas de seguridad.",
            "Capacitamos regularmente a nuestro personal sobre mejores prácticas de seguridad.",
        ],
    },
    {
        id: "cookies",
        title: "Cookies y Tecnologías Similares",
        icon: <Cookie className="h-5 w-5" />,
        content: [
            "Utilizamos cookies para mejorar su experiencia de navegación y recordar sus preferencias.",
            "Las cookies esenciales son necesarias para el funcionamiento básico del sitio.",
            "Las cookies de análisis nos ayudan a entender cómo los usuarios interactúan con nuestro sitio.",
            "Las cookies de marketing se usan para mostrar anuncios relevantes (solo con su consentimiento).",
            "Puede controlar las cookies a través de la configuración de su navegador.",
            "También utilizamos píxeles de seguimiento y tecnologías similares para análisis.",
            "Nuestra política de cookies proporciona información detallada sobre cada tipo de cookie.",
        ],
    },
    {
        id: "rights",
        title: "Sus Derechos de Privacidad",
        icon: <Mail className="h-5 w-5" />,
        content: [
            "Derecho de acceso: puede solicitar una copia de la información personal que tenemos sobre usted.",
            "Derecho de rectificación: puede solicitar que corrijamos información inexacta o incompleta.",
            "Derecho de eliminación: puede solicitar que eliminemos su información personal en ciertas circunstancias.",
            "Derecho de portabilidad: puede solicitar que transfiramos sus datos a otro servicio.",
            "Derecho de oposición: puede oponerse al procesamiento de sus datos para ciertos fines.",
            "Derecho de restricción: puede solicitar que limitemos el procesamiento de sus datos.",
            "Para ejercer estos derechos, contáctenos en privacy@ticketazo.com.",
        ],
    },
]

export default function PrivacyPage() {
    const [activeSection, setActiveSection] = useState("overview")

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Política de Privacidad</h1>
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
                                {privacySections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`w-full flex items-center px-3 py-2 rounded-md text-left transition-colors ${activeSection === section.id ? "bg-purple-100 text-purple-700 font-medium" : "hover:bg-gray-100"
                                            }`}
                                    >
                                        <div className="flex items-center">
                                            {section.icon}
                                            <span className="ml-2 text-sm">{section.title}</span>
                                        </div>
                                    </button>
                                ))}
                            </nav>

                            {/* Quick Contact */}
                            <div className="mt-8 pt-6 border-t">
                                <h4 className="font-semibold mb-3">¿Preguntas sobre privacidad?</h4>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>
                                        <strong>Email:</strong> privacy@ticketazo.com
                                    </p>
                                    <p>
                                        <strong>Teléfono:</strong> +1 (555) 123-4567
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-lg shadow-md">
                            {privacySections.map((section) => (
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

                        {/* Data Protection Notice */}
                        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <div className="flex items-start">
                                <Shield className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Compromiso con la Protección de Datos</h3>
                                    <p className="text-blue-700">
                                        Cumplimos con las principales regulaciones de protección de datos, incluyendo GDPR, CCPA y otras
                                        leyes locales. Su privacidad es fundamental para nosotros, y trabajamos continuamente para mejorar
                                        nuestras prácticas de protección de datos.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact for Privacy Concerns */}
                        <div className="mt-6 bg-gray-100 rounded-lg p-6">
                            <div className="flex items-start">
                                <AlertCircle className="h-6 w-6 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">Contacto para Asuntos de Privacidad</h3>
                                    <p className="text-gray-600 mb-4">
                                        Si tiene preguntas, inquietudes o desea ejercer sus derechos de privacidad, puede contactar a
                                        nuestro Oficial de Protección de Datos:
                                    </p>
                                    <div className="space-y-2 text-sm">
                                        <p>
                                            <strong>Email:</strong> privacy@ticketazo.com
                                        </p>
                                        <p>
                                            <strong>Teléfono:</strong> +1 (555) 123-4567 ext. 101
                                        </p>
                                        <p>
                                            <strong>Dirección:</strong> Data Protection Officer, 123 Lucky Street, Prize City, PC 12345
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}