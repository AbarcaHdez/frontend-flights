import { z } from "zod";

const AirportSchema = z.object({
  id: z.string(),
  name: z.string(),
  time: z.string(),
});

const FlightSegmentSchema = z.object({
  departure_airport: AirportSchema,
  arrival_airport: AirportSchema,

  airline: z.string(),
  airline_logo: z.string().optional(),

  flight_number: z.string(),

  duration: z.number(),

  airplane: z.string().optional(),

  travel_class: z.string().optional(),
});

const LayoverSchema = z.object({
  id: z.string(),
  name: z.string(),
  duration: z.number(),
  overnight: z.boolean().optional(),
});

const BestFlightSchema = z.object({
  flights: z.array(FlightSegmentSchema),

  layovers: z.array(LayoverSchema).optional(),

  total_duration: z.number(),

  carbon_emissions: z.object({
    this_flight: z.number(),
    typical_for_this_route: z.number(),
    difference_percent: z.number(),
  }).optional(),

  price: z.number(),

  type: z.string(),

  airline_logo: z.string().optional(),
});

export const FlightsAPIResponseSchema = z.object({
  best_flights: z.array(BestFlightSchema),
  other_flights: z.array(BestFlightSchema).optional(),
});

export type Flight = z.infer<typeof BestFlightSchema>;
export type Layover = z.infer<typeof LayoverSchema>;