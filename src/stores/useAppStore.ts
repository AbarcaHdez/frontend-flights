import { create } from 'zustand'
import { createFlightsSlice, type FlightsSliceType } from './fligthsSlice'

export const useAppStore = create<FlightsSliceType>( (...a) => ({
    ...createFlightsSlice(...a)
}))