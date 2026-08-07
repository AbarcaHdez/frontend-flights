import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Modal from '../components/Modal'
import StopsModal from '../components/StopsModal'

export default function Layout() {
    return (
        <>
            <Header />

            <main className='container mx-auto px-16 py-16'>
                <Outlet />
            </main>

            <Modal />
            <StopsModal />

        </>
    )
}
