import { notFound } from "next/navigation"
import LiveStream from "./components/LiveStream"

// Sample live raffles data
const liveRafflesData = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    description: "El último iPhone con todas las características premium",
    image: "/placeholder.svg?height=400&width=600",
    prize: "$1,199",
    totalTickets: 100,
    soldTickets: 100,
    startTime: "2024-02-15T20:00:00",
    status: "live", // live, upcoming, finished
    streamUrl: "https://example.com/stream",
    youtubeId: "jfKfPfyJRdk", // Real YouTube ID for stream
    participants: [
      { number: 1, name: "Juan Pérez", email: "juan@email.com" },
      { number: 15, name: "María García", email: "maria@email.com" },
      { number: 23, name: "Carlos López", email: "carlos@email.com" },
      { number: 42, name: "Ana Martínez", email: "ana@email.com" },
      { number: 67, name: "Luis Rodríguez", email: "luis@email.com" },
      { number: 89, name: "Sofia Hernández", email: "sofia@email.com" },
      { number: 34, name: "Diego Ruiz", email: "diego@email.com" },
      { number: 56, name: "Carmen Jiménez", email: "carmen@email.com" },
      { number: 78, name: "Roberto Silva", email: "roberto@email.com" },
      { number: 91, name: "Patricia Morales", email: "patricia@email.com" },
    ],
    winner: null, // Will be set during the raffle
  },
]

export default function LiveStreamPage({ params }: { params: { id: string } }) {
  const raffleData = liveRafflesData.find((r) => r.id === Number.parseInt(params.id))

  if (!raffleData) {
    notFound()
  }

  return <LiveStream raffle={raffleData} />
}
