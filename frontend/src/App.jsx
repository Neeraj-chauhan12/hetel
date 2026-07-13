import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from '../src/components/Navbar'
import Footer from '../src/components/Footer'
import ScrollProgress from '../src/components/ScrollProgress'
import BackToTop from '../src/components/BackToTop'
import FloatingActions from '../src/components/FloatingActions'
import Home from '../src/pages/Home'
import Rooms from '../src/pages/Rooms'
import Dining from '../src/pages/Dining'
import Amenities from '../src/pages/Amenities'
import Gallery from '../src/pages/Gallery'
import About from '../src/pages/About'
import Contact from '../src/pages/Contact'
import Booking from '../src/pages/Booking'

const AnimatedRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<Home />} />
        <Route path='/rooms' element={<Rooms />} />
        <Route path='/dining' element={<Dining />} />
        <Route path='/amenities' element={<Amenities />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/booking' element={<Booking />} />
        <Route path='*' element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

const App = () => {
  return (
    <div
      className='min-h-screen bg-slate-950 text-white'
      style={{
        backgroundImage:
          'radial-gradient(circle at top, rgba(201, 162, 39, 0.12), transparent 35%), radial-gradient(circle at bottom, rgba(255, 255, 255, 0.04), transparent 25%)',
      }}
    >
      <BrowserRouter>
        <ScrollProgress />
        <Navbar />
        <main className='overflow-hidden'>
          <AnimatedRoutes />
        </main>
        <Footer />
        <BackToTop />
        <FloatingActions />
      </BrowserRouter>
    </div>
  )
}

export default App
