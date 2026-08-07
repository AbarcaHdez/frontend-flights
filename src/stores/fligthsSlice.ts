import type { StateCreator } from "zustand"
import { getFlights } from "../services/FlightService"
import type { Flight, Layover } from "../utils/flights-schema"

export type SelectedAirports = {
    departureId: string
    arrivalId: string
}

export type FlightsSliceType = {
    flights: Flight[],
    isLoading: boolean,
    isAirportsModalOpen: boolean,
    isStopsModalOpen: boolean,
    selectedAirports: SelectedAirports | null,
    selectedStops: Layover[] | null,
    fetchFlights: (departureId: string, arrivalId: string, outboundDate: string) => Promise<void>
    seeAirports: (departureId: string, arrivalId: string) => void
    seeStops: (layovers: Layover[]) => void
    closeAirportsModal: () => void
    closeStopsModal: () => void
}

export const createFlightsSlice : StateCreator<FlightsSliceType> = (set) => ({
    flights: [],
    isLoading: false,
    isAirportsModalOpen: false,
    isStopsModalOpen: false,
    selectedAirports: null,
    selectedStops: null,
    fetchFlights: async (departureId, arrivalId, outboundDate) => {
        set({ isLoading: true })
        const flights = await getFlights(departureId, arrivalId, outboundDate)
        console.log(flights)
        set({ flights, isLoading: false })
    },
    seeAirports: (departureId, arrivalId) => {
        set({ selectedAirports: { departureId, arrivalId }, isAirportsModalOpen: true })
    },
    seeStops: (layovers) => {
        set({ selectedStops: layovers, isStopsModalOpen: true })
    },
    closeAirportsModal: () => {
        set({ isAirportsModalOpen: false })
    },
    closeStopsModal: () => {
        set({ isStopsModalOpen: false })
    }
})