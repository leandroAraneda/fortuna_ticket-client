import { notFound } from "next/navigation"
import { getDraws } from "@/lib/draws"
import { Draw } from "@/lib/interfaces/draws"
import { formatCLP } from "@/utils/formats"
import RaffleDetail from "./components/RaffleDetail"

// Función para transformar los datos de la API al formato esperado por RaffleDetail
function transformDrawToRaffleData(draw: Draw): any {
  return {
    id: draw.id,
    title: draw.title,
    description: draw.description, // Preservar el array original para BlocksRenderer
    image: (draw as any).image || "/placeholder.svg",
    images: (draw as any).images || ["/placeholder.svg"],
    prize: draw.total_value_price ? `$${formatCLP(draw.total_value_price)}` : "-",
    ticketPrice: draw.number_price,
    totalTickets: draw.total_numbers,
    soldTickets: draw.soldCount ?? 0,
    availableNumbers: Array.from({ length: draw.total_numbers }, (_, i) => i + 1),
    draw_date_time: draw.draw_date_time,
    status: draw.draw_status.toLowerCase(),
    features: [
      `Precio por ticket: $${formatCLP(draw.number_price)}`,
      `Tickets a la Venta: ${draw.total_numbers}`,
      `Valor del premio: $${draw.total_value_price ? formatCLP(draw.total_value_price) : 'No definido'}`,
      `Estado: ${draw.draw_status}`,
      draw.draw_date_time ? `Fecha de sorteo: ${new Date(draw.draw_date_time).toLocaleDateString()}` : "Fecha de sorteo: Fecha por definir"
    ],
  };
}

export default async function RafflePage({ params }: { params: { id: string } }) {
  try {
    const draws = await getDraws();
    const draw = draws.find((r: Draw) => r.id === Number.parseInt(params.id));

    if (!draw) {
      notFound();
    }

    const raffleData = transformDrawToRaffleData(draw);
    return <RaffleDetail raffle={raffleData} />;
  } catch (error) {
    console.error('Error fetching raffle data:', error);
    notFound();
  }
}
