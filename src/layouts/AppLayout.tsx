import { Outlet } from 'react-router'
import Header from '../components/Header/Header'
import Footer from '../components/Footer'

const AppLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
export default AppLayout
