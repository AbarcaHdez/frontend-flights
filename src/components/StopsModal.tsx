import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useAppStore } from '../stores/useAppStore'

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

export default function StopsModal() {
  const isOpen = useAppStore((state) => state.isStopsModalOpen)
  const selectedStops = useAppStore((state) => state.selectedStops)
  const close = useAppStore((state) => state.closeStopsModal)

  return (
    <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
          >
            <DialogTitle as="h3" className="text-lg font-bold text-gray-800">
              Escalas del vuelo
            </DialogTitle>

            <div className="mt-4 space-y-4">
              {selectedStops?.map((layover, index) => (
                <div key={layover.id + index}>
                  <p className="text-xs uppercase font-bold text-pink-600">Escala {index + 1}</p>
                  <p className="text-gray-800">{layover.name} ({layover.id})</p>
                  <p className="text-sm text-gray-500">Espera: {formatDuration(layover.duration)}{layover.overnight ? ' · Nocturna' : ''}</p>
                </div>
              ))}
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
