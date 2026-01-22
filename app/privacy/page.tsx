import type { Metadata } from "next"
import PrivacyPage from "./components/PrivacyPage"

export const metadata: Metadata = {
    title: "Política de Privacidad - Ticketazo",
    description: "Conoce cómo protegemos y manejamos tu información personal en Ticketazo.",
}

export default function Privacy() {
    return <PrivacyPage />
}