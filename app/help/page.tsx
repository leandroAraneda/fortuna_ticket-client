import type { Metadata } from "next"
import HelpPage from "./components/HelpPage"

export const metadata: Metadata = {
    title: "Centro de Ayuda - Ticketazo",
    description: "Encuentra respuestas a las preguntas más frecuentes sobre nuestros sorteos online.",
}

export default function Help() {
    return <HelpPage />
}