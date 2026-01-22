"use client"

import Link from "next/link"
import Image from "next/image"
import { Clock, Ticket, DollarSign, Info, Eye } from "lucide-react"
import { useState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { Draw } from "@/lib/interfaces/draws"
import { formatCLP } from "@/utils/formats"

export default function ActiveRaffles() {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Sorteos Activos
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestros emocionantes sorteos disponibles. ¡Elige tu favorito y participa ahora!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <RafflesList />
        </div>

        <div className="text-center mt-12">
          <Link href="/raffles">
            <Button variant="outline" size="lg" className="border-purple-300 hover:bg-purple-50 bg-transparent">
              Ver Todos los Sorteos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

function RafflesList() {
  const [draws, setDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function fetchDraws() {
      try {
        const response = await fetch('/api/draws?populate=category&populate=images');

        if (!response.ok) {
          throw new Error('Failed to fetch draws');
        }

        const data = await response.json();

        setDraws(data);
      } catch (error) {
        console.error('Error fetching draws:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDraws();
  }, []);

  if (loading) {
    return <div className="text-center">Cargando sorteos...</div>;
  }

  if (draws.length === 0) return null;

  return (
    <>
      {draws.map((raffle: Draw, index) => {
        // Usar draw_status para featured/active
        const isFeatured = raffle.draw_status === "Activo";
        const isActive = raffle.draw_status === "active";

        // Usar number_price como ticketPrice, total_numbers como totalTickets
        // No hay soldTickets, así que asumimos 0 o puedes calcularlo si tienes esa info
        const ticketPrice = raffle.number_price;
        const totalTickets = raffle.total_numbers;
        const soldTickets = 0; // Cambia esto si tienes la info real

        // Usar total_value_price como prize en CLP
        const prize = raffle.total_value_price ? `$${formatCLP(raffle.total_value_price)}` : "-";

        // Usar draw_date_time como endDate
        const endDate = raffle.draw_date_time ? new Date(raffle.draw_date_time).toLocaleDateString() : "-";

        // Descripción puede ser string o array, aquí lo mostramos como string
        const description = Array.isArray(raffle.description) ? raffle.description.join(" ") : String(raffle.description);

        // Construir URL completa de la imagen
        const getImageUrl = () => {

          if ((raffle as any).image) {
            const imageUrl = (raffle as any).image;

            if (imageUrl.startsWith('http')) {
              return `/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
            }

            const fullUrl = `${process.env.NEXT_PUBLIC_STRAPI_HOST || 'http://localhost:1337'}${imageUrl}`;
            return `/api/image-proxy?url=${encodeURIComponent(fullUrl)}`;
          }

          return "/placeholder.svg";
        };

        return (
          <Card
            key={raffle.id}
            className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-0 bg-white/80 backdrop-blur-sm"
          >
            <CardHeader className="p-0">
              <div className="relative">
                <div className="relative w-full h-48 bg-gray-100 flex items-center justify-center">
                  <Image
                    src={getImageUrl()}
                    alt={raffle.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                    unoptimized={true}
                    priority={index < 4} // Dar prioridad a las primeras 4 imágenes
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const placeholder = e.currentTarget.nextElementSibling as HTMLElement;
                      if (placeholder) placeholder.style.display = 'flex';
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-gray-200 flex flex-col items-center justify-center text-gray-500"
                    style={{ display: 'none' }}
                  >
                    <div className="w-16 h-16 bg-gray-300 rounded-lg mb-2 flex items-center justify-center">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm">Imagen no disponible</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-semibold">
                  Precio de referencia: {prize}
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-4">
              <CardTitle className="text-lg mb-2 text-gray-800">{raffle.title}</CardTitle>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-1" />
                    Valor Ticket
                  </span>
                  <span className="font-semibold text-blue-600">${formatCLP(ticketPrice)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    Fecha de sorteo
                  </span>
                  {raffle.draw_date_time ? (
                    <span className="font-semibold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded">{new Date(raffle.draw_date_time).toLocaleDateString()}</span>
                  ) : (
                    <span className="font-semibold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded">Por Definir</span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center text-gray-600">
                    <Ticket className="h-4 w-4 mr-1" />
                    Tickets a la venta
                  </span>
                  <span className="font-semibold text-blue-600">
                    {totalTickets.toLocaleString('es-CL')}
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${totalTickets > 0 ? ((raffle.soldCount ?? 0) / totalTickets) * 100 : 0}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {totalTickets > 0 ? Math.round(((raffle.soldCount ?? 0) / totalTickets) * 100) : 0}% vendido
                </p>
              </div>
            </CardContent>

            <CardFooter className="p-4 pt-0">
              <div className="w-full space-y-2">
                <Link href={`/raffle/${raffle.id}`} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    Participar Ahora
                  </Button>
                </Link>
                {raffle.draw_status === "Activo" && (
                  <Link href={`/raffle/${raffle.id}/live`} className="w-full">
                    <Button
                      variant="outline"
                      className="w-full mt-2 border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
                      size="sm"
                    >
                      🔴 Ver en Vivo
                    </Button>
                  </Link>
                )}

                {raffle.draw_status === "Sorteado" && (
                  <Link href={`/raffle/${raffle.id}/live`} className="w-full">
                    <Button
                      variant="outline"
                      className="w-full mt-2 border-blue-500 text-blue-600 hover:bg-blue-50 bg-transparent"
                      size="sm"
                    >
                      <Eye className="inline-block w-4 h-4 mr-1 align-text-bottom text-blue-600" />
                      Ver detalles del sorteo
                    </Button>
                  </Link>
                )}
              </div>
            </CardFooter>
          </Card>
        );
      })}
    </>
  );
}