import { useMemo } from "react"
import { useAppStore } from "../stores/useAppStore"
import Table from "../components/Table"

export default function IndexPage() {

  const flights = useAppStore((state) => state.flights)
  const isLoading = useAppStore((state) => state.isLoading)

  const hasFlights = useMemo(() => flights.length , [flights])

  return (
    <>
      <h1 className="text-6xl font-extrabold">Vuelos</h1>

      {isLoading ? (
        <div className="sk-folding-cube">
          <div className="sk-cube1 sk-cube"></div>
          <div className="sk-cube2 sk-cube"></div>
          <div className="sk-cube4 sk-cube"></div>
          <div className="sk-cube3 sk-cube"></div>
        </div>
      ) : hasFlights ? (
        <Table flights={flights} />
      ) : (
        <p className="my-10 text-center text-2xl">
          No hay resultados, utiliza el formulario para buscar otros vuelos
        </p>
      )}
    </>
  )
}
