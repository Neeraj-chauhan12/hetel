//import { Instagram, Facebook, Twitter, LinkedIn } from 'lucide-react'
import { Link } from 'react-router-dom'

const links = [
  { title: 'Home', path: '/' },
  { title: 'Rooms', path: '/rooms' },
  { title: 'Dining', path: '/dining' },
  { title: 'Amenities', path: '/amenities' },
  { title: 'Gallery', path: '/gallery' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
]

const Footer = () => (
  <footer className='border-t border-white/10 bg-slate-950/90 py-16 text-slate-300'>
    <div className='container mx-auto grid gap-10 px-5 md:grid-cols-3 md:px-8'>
      <div className='space-y-5'>
        <div className='inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-3 shadow-premium'>
          <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-slate-950'>L</span>
          <div>
            <p className='text-sm uppercase tracking-[0.24em] text-slate-400'>Lumière Palace</p>
            <p className='text-lg font-semibold text-white'>Luxury redefined in every stay.</p>
          </div>
        </div>
        <p className='max-w-sm leading-7 text-slate-400'>Discover bespoke hospitality with effortless service, culinary experiences that impress, and private spaces designed for modern luxury.</p>
        {/* <div className='flex items-center gap-3 text-white'>
          <a href='#' aria-label='Instagram' className='rounded-full bg-white/10 p-3 transition hover:bg-white/20'>
            <Instagram size={18} />
          </a>
          <a href='#' aria-label='Facebook' className='rounded-full bg-white/10 p-3 transition hover:bg-white/20'>
            <Facebook size={18} />
          </a>
          <a href='#' aria-label='Twitter' className='rounded-full bg-white/10 p-3 transition hover:bg-white/20'>
            <Twitter size={18} />
          </a>
          <a href='#' aria-label='LinkedIn' className='rounded-full bg-white/10 p-3 transition hover:bg-white/20'>
            <LinkedIn size={18} />
          </a>
        </div> */}
      </div>

      <div className='grid gap-4 sm:grid-cols-2 md:col-span-2'>
        <div className='space-y-4'>
          <h3 className='text-lg font-semibold text-white'>Quick Links</h3>
          <ul className='grid gap-3 text-slate-400'>
            {links.slice(0, 4).map(item => (
              <li key={item.path}>
                <Link to={item.path} className='transition hover:text-white'>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className='space-y-4'>
          <h3 className='text-lg font-semibold text-white'>Instagram Moments</h3>
          <div className='grid grid-cols-3 gap-3'>
            {[1, 2, 3, 4, 5, 6].map(item => (
              <div key={item} className='h-20 overflow-hidden rounded-3xl border border-white/10 bg-white/5'>
                <img
                  src={`https://images.unsplash.com/photo-15${item}0043847?auto=format&fit=crop&w=400&q=70`}
                  alt='Gallery thumb'
                  className='h-full w-full object-cover transition duration-500 hover:scale-110'
                  loading='lazy'
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className='container mx-auto mt-12 px-5 text-center text-sm text-slate-500 md:px-8'>
      © 2026 Lumière Palace. Crafted for unforgettable luxury experiences.
    </div>
  </footer>
)

export default Footer
