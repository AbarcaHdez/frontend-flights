import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import airpots from '../data/airports.json'
import { useAppStore } from '../stores/useAppStore'

function findAirport(iata: string) {
  return airpots.find((airport) => airport.iata === iata)
}

export default function Modal() {
  const isOpen = useAppStore((state) => state.isAirportsModalOpen)
  const selectedAirports = useAppStore((state) => state.selectedAirports)
  const close = useAppStore((state) => state.closeAirportsModal)

  const departure = selectedAirports && findAirport(selectedAirports.departureId)
  const arrival = selectedAirports && findAirport(selectedAirports.arrivalId)

  return (
    <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
          >
            <DialogTitle as="h3" className="text-lg font-bold text-gray-800">
              Aeropuertos del vuelo
            </DialogTitle>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs uppercase font-bold text-pink-600">Salida</p>
                <p className="text-gray-800">{departure ? `${departure.city} - ${departure.name} (${departure.iata})` : selectedAirports?.departureId}</p>
              </div>
              <div>
                <p className="text-xs uppercase font-bold text-pink-600">Llegada</p>
                <p className="text-gray-800">{arrival ? `${arrival.city} - ${arrival.name} (${arrival.iata})` : selectedAirports?.arrivalId}</p>
              </div>
            </div>

            <div className="mt-6 items-center justify-end gap-2 sm:flex">
              <Button
                className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-pink-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-pink-900"
                onClick={close}
              >
                Cerrar
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}
