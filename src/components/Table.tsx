import { useState } from "react"
import { useAppStore } from "../stores/useAppStore"
import type { Flight } from "../utils/flights-schema"

type TableProps = {
    flights: Flight[]
}

function formatDuration(minutes: number) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
}

function formatPrice(price: number) {
    return price.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })
}

function formatFlightDate(dateTime: string) {
    const [date] = dateTime.split(' ');

    const [year, month, day] = date.split('-');

    const months = [
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre'
    ];

    return `${day}-${months[Number(month) - 1]}-${year}`;
}

export default function Table({ flights }: TableProps) {

    const seeAirports = useAppStore( (state) => state.seeAirports)
    const seeStops = useAppStore( (state) => state.seeStops)

    const [savedFlights, setSavedFlights] = useState<Set<number>>(new Set())

    const toggleSaved = (index: number) => {
        setSavedFlights((prev) => {
            const next = new Set(prev)
            if (next.has(index)) {
                next.delete(index)
            } else {
                next.add(index)
            }
            return next
        })
    }

    return (
        <div className="my-10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-pink-800 text-white uppercase text-sm">
                        <th className="p-3">Aerolínea</th>
                        <th className="p-3">Ruta</th>
                        <th className="p-3">Salida</th>
                        <th className="p-3">Llegada</th>
                        <th className="p-3">Duración</th>
                        <th className="p-3">Escalas</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3">Precio</th>
                        <th className="p-3">Guardar Vuelo</th>
                    </tr>
                </thead>
                <tbody>
                    {flights.map((flight, index) => {
                        const firstSegment = flight.flights[0]
                        const lastSegment = flight.flights[flight.flights.length - 1]
                        const stops = flight.flights.length - 1

                        return (
                            <tr key={index} className="border-b border-pink-200 even:bg-pink-50">
                                <td className="p-3">
                                    <div className="flex items-center gap-2">
                                        {flight.airline_logo && (
                                            <img src={flight.airline_logo} alt={firstSegment.airline} className="w-8 h-8 object-contain" />
                                        )}
                                        {firstSegment.airline}
                                    </div>
                                </td>
                                <td className="p-3"> <a onClick={() => seeAirports(firstSegment.departure_airport.id, lastSegment.arrival_airport.id)} className="text-pink-600 hover:text-pink-800 cursor-pointer">
                                    {firstSegment.departure_airport.id} → {lastSegment.arrival_airport.id}
                                </a> </td>
                                <td className="p-3">{formatFlightDate(firstSegment.departure_airport.time)}</td>
                                <td className="p-3">{formatFlightDate(lastSegment.arrival_airport.time)}</td>
                                <td className="p-3">{formatDuration(flight.total_duration)}</td>
                                <td className="p-3">
                                    {stops === 0 ? 'Directo' : (
                                        <a onClick={() => seeStops(flight.layovers ?? [])} className="text-pink-600 hover:text-pink-800 cursor-pointer">
                                            {stops} escala{stops > 1 ? 's' : ''}
                                        </a>
                                    )}
                                </td>
                                <td className="p-3">{flight.type}</td>
                                <td className="p-3 font-bold">{formatPrice(flight.price)}</td>
                                <td className="p-3 text-center">
                                    <button
                                        type="button"
                                        onClick={() => toggleSaved(index)}
                                        aria-label={savedFlights.has(index) ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                                        className="cursor-pointer text-4xl text-pink-800 hover:scale-110 transition-transform"
                                    >
                                        {savedFlights.has(index) ? '★' : '☆'}
                                    </button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
