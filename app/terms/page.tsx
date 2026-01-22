import type { Metadata } from "next"
import TermsPage from "./components/TermsPage"

export const metadata: Metadata = {
    title: "Términos y Condiciones - Ticketazo",
    description: "Lee nuestros términos y condiciones para participar en los sorteos de Ticketazo.",
}

export default function Terms() {
    return <TermsPage />
}