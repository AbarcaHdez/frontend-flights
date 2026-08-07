import airpots from '../data/airports.json'
import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAppStore } from "../stores/useAppStore";

export default function Header() {

    const { pathname } = useLocation()
    const isHome = useMemo(() => pathname === '/' , [pathname]) //detectar página de inicio

    const fetchFlights = useAppStore((state) => state.fetchFlights)

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const from = formData.get('from') as string
        const to = formData.get('to') as string
        const date = formData.get('date') as string

        fetchFlights(from, to, date)
    }

    return (
        <header className={!isHome ? 'bg-pink-200' : 'bg-header bg-no-repeat'}>
            <div className="mx-auto container px-5 py-10">
                <div className="flex justify-between items-center px-16">
                    <div className="px-10">
                        <img className="w-40" src="logo2.png" alt="logotipo" />
                    </div>
                    <nav className="flex gap-4">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? 'text-pink-500 uppercase font-bold cursor-pointer' : 'text-white uppercase font-bold cursor-pointer'
                            }
                        >Inicio</NavLink>
                        <NavLink
                            to="/favoritos"
                            className={({ isActive }) =>
                                isActive ? 'text-pink-500 uppercase font-bold cursor-pointer' : 'text-white uppercase font-bold cursor-pointer'
                            }
                        >Favoritos</NavLink>
                    </nav>
                </div>

                {isHome && (
                    <div className="px-16">
                        <form
                        onSubmit={handleSubmit}
                        className="md:w-1/2 2xl:w-7/12 bg-pink-300 my-9 p-10 rounded-lg shadow space-y-6"
                    >
                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="date"
                                        className="block text-white uppercase font-extrabold text-sm"
                                    >Fecha del vuelo</label>
                                    <input
                                        id="date"
                                        type="date"
                                        name="date"
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        className="p-3 w-full rounded-lg bg-white text-gray-800 focus:outline-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="date"
                                        className="block text-white uppercase font-extrabold text-sm"
                                    >Desde</label>
                                    <select
                                        id="from"
                                        name="from"
                                        required
                                        className="p-3 w-full rounded-lg bg-white text-gray-800 focus:outline-none"
                                    >
                                        <option value="">-- Seleccione --</option>
                                        {airpots.map((airport) => (
                                            <option key={airport.iata} value={airport.iata}>{airport.city}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="date"
                                        className="block text-white uppercase font-extrabold text-sm"
                                    >A</label>
                                    <select
                                        id="to"
                                        name="to"
                                        required
                                        className="p-3 w-full rounded-lg bg-white text-gray-800 focus:outline-none"
                                    >
                                        <option value="">-- Seleccione --</option>
                                        {airpots.map((airport) => (
                                            <option key={airport.iata} value={airport.iata}>{airport.city}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <input
                                type="submit"
                                value="Buscar vuelos"
                                className="w-full text-sm bg-pink-800 text-white uppercase font-bold p-3 rounded-lg cursor-pointer hover:bg-pink-900 transition-colors"
                            ></input>
                            
                        </form>
                    </div>
                    
                )}

            </div>
        </header>
    )
}
