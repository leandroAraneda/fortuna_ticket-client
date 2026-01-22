import type { Metadata } from "next"
import ContactPage from "./components/ContactPage"

export const metadata: Metadata = {
    title: "Contacto - Ticketazo",
    description: "Ponte en contacto con nuestro equipo de soporte. Estamos aquí para ayudarte.",
}

export default function Contact() {
    return <ContactPage />
}