import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Moon, SunMedium } from 'lucide-react'

const navItems = [
  { title: 'Home', path: '/' },
  { title: 'Rooms', path: '/rooms' },
  { title: 'Dining', path: '/dining' },
  { title: 'Amenities', path: '/amenities' },
  { title: 'Gallery', path: '/gallery' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const saved = window.localStorage.getItem('hotel-dark-mode')
    if (saved === 'false') {
      setDarkMode(false)
      document.documentElement.classList.remove('light')
    }
  }, [])

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 60)
    handle()
    window.addEventListener('scroll', handle)
    return () => window.removeEventListener('scroll', handle)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
    }
    window.localStorage.setItem('hotel-dark-mode', darkMode ? 'true' : 'false')
  }, [darkMode])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/85 text-slate-900 shadow-xl backdrop-blur-xl border-b border-slate-200/40' : 'bg-transparent text-white'} `}
    >
      <div className='container mx-auto flex items-center justify-between gap-4 px-5 py-4 md:px-8'>
        <Link to='/' className='flex items-center gap-3 text-sm uppercase tracking-[0.3em] font-semibold'>
          <span className='inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-slate-950 shadow-lg'>L</span>
          <span className='hidden sm:inline'>Lumière Palace</span>
        </Link>

        <nav className='hidden items-center gap-8 md:flex'>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `transition-colors duration-300 ${isActive ? 'text-accent font-semibold' : 'text-current hover:text-accent'}`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className='flex items-center gap-3'>
          <button
            type='button'
            onClick={() => setDarkMode(prev => !prev)}
            className='hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-lg transition duration-300 hover:bg-white/20 md:inline-flex'
            aria-label='Toggle theme'
          >
            {darkMode ? <Moon size={18} /> : <SunMedium size={18} />}
          </button>

          <Link
            to='/booking'
            className='hidden rounded-full border border-white/15 bg-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:shadow-premium md:inline-flex'
          >
            Book Now
          </Link>

          <button
            type='button'
            className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xl transition duration-300 hover:bg-white/20 md:hidden'
            onClick={() => setOpen(prev => !prev)}
            aria-label='Toggle menu'
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`absolute inset-x-0 top-full z-40 overflow-hidden bg-slate-950/95 text-white transition-all duration-500 md:hidden ${open ? 'max-h-[420px] pb-6 pt-6' : 'max-h-0'} `}
      >
        <div className='container mx-auto flex flex-col gap-4 px-5'>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className='rounded-3xl border border-slate-200/10 bg-white/5 px-4 py-3 text-base font-medium transition hover:border-white/20 hover:bg-white/10'
            >
              {item.title}
            </Link>
          ))}
          <Link
            to='/booking'
            onClick={() => setOpen(false)}
            className='mt-2 inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:shadow-premium'
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar
