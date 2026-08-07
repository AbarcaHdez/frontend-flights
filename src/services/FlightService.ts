import axios from 'axios'
import { FlightsAPIResponseSchema } from '../utils/flights-schema'

const API_URL = `${import.meta.env.VITE_API_URL}/api/flights`

export async function getFlights(
    departureId: string,
    arrivalId: string,
    outboundDate: string
) {
    const params = {
        departure_id: departureId,
        arrival_id: arrivalId,
        outbound_date: outboundDate
    }

    const response = await axios.get(API_URL, { params })

    const result = FlightsAPIResponseSchema.safeParse(response.data)

    if (!result.success) {
        console.error(result.error)
        throw new Error('Respuesta de vuelos inválida')
    }

    return result.data.best_flights
}