import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Star, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const roomData = [
  {
    id: 1,
    name: 'Grand Deluxe Suite',
    type: 'Deluxe',
    description: 'Spacious suite with panoramic city views, private lounge, and deep-soak tub.',
    price: '$520',
    rating: 4.9,
    features: ['King-size bed', 'Marble bath', 'Smart room controls'],
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    name: 'Royal Premium Room',
    type: 'Premium',
    description: 'Refined retreat with luxurious bedding, curated minibar, and city lights.',
    price: '$620',
    rating: 4.8,
    features: ['Premium bedding', 'Private balcony', 'In-room dining'],
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    name: 'Skyline Family Suite',
    type: 'Family',
    description: 'A grand suite with separate living area, connecting rooms, and rooftop access.',
    price: '$760',
    rating: 4.9,
    features: ['Family lounge', 'Bunk beds', 'Kids welcome kit'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    name: 'Executive Horizon Suite',
    type: 'Suite',
    description: 'Opulent suite with separate workspace, dining table, and skyline terrace.',
    price: '$890',
    rating: 5.0,
    features: ['Private office', 'Terrace view', 'Butler service'],
    image: 'https://images.unsplash.com/photo-1512917774080-5f4a3e1f3653?auto=format&fit=crop&w=1200&q=80',
  },
]

const categories = ['All', 'Deluxe', 'Premium', 'Suite', 'Family']

const Rooms = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filteredRooms = useMemo(() => {
    return roomData.filter(room => {
      const matchesCategory = category === 'All' || room.type === category
      const matchesText = [room.name, room.type, room.description].join(' ').toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesText
    })
  }, [search, category])

  return (
    <div className='container mx-auto px-5 py-24 md:px-8'>
      <section
        className='rounded-[3rem] border border-white/10 p-10 shadow-premium'
        style={{
          backgroundImage:
            'radial-gradient(circle at top, rgba(201, 162, 39, 0.12), transparent 25%), linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.98))',
        }}
      >
        <div className='grid gap-10 lg:grid-cols-[0.95fr_0.7fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.28em] text-accent'>Rooms</p>
            <h1 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Discover suites designed for modern luxury and comfort.</h1>
            <p className='max-w-2xl leading-8 text-slate-300'>Choose from refined rooms, spacious family retreats, and executive suites with personalized amenities.</p>
          </div>
          <div className='space-y-4'>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-4'>
              <label className='sr-only' htmlFor='room-search'>Search rooms</label>
              <div className='relative'>
                <Search className='pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400' />
                <input
                  id='room-search'
                  type='text'
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder='Search rooms, style, view...'
                  className='w-full rounded-3xl border border-white/10 bg-transparent py-4 pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500'
                />
              </div>
            </div>
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
              {categories.map(cat => (
                <button
                  key={cat}
                  type='button'
                  onClick={() => setCategory(cat)}
                  className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${category === cat ? 'bg-accent text-slate-950' : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='mt-12 grid gap-8 lg:grid-cols-2'>
        {filteredRooms.map(room => (
          <motion.article key={room.id} whileHover={{ y: -6 }} className='overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-premium'>
            <div className='relative h-80 overflow-hidden'>
              <img src={room.image} alt={room.name} className='h-full w-full object-cover transition duration-500 hover:scale-105' loading='lazy' />
              <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/90 to-transparent p-6'>
                <span className='rounded-full bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-accent'>{room.type}</span>
              </div>
            </div>
            <div className='p-8'>
              <div className='flex items-start justify-between gap-4'>
                <div>
                  <h2 className='text-3xl font-semibold text-white'>{room.name}</h2>
                  <p className='mt-3 text-slate-300'>{room.description}</p>
                </div>
                <div className='text-right'>
                  <p className='text-3xl font-semibold text-accent'>{room.price}</p>
                  <p className='text-sm uppercase tracking-[0.24em] text-slate-400'>Per Night</p>
                </div>
              </div>

              <div className='mt-8 grid gap-3 sm:grid-cols-2'>
                {room.features.map(feature => (
                  <div key={feature} className='rounded-3xl border border-white/10 bg-white/5 p-4'>
                    <p className='text-sm text-slate-300'>{feature}</p>
                  </div>
                ))}
              </div>

              <div className='mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div className='inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-3 text-sm text-slate-200'>
                  <Star size={16} className='text-accent' />
                  {room.rating} rating
                </div>
                <Link to='/booking' className='inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>
                  Book Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {filteredRooms.length === 0 && (
        <div className='rounded-4xl border border-white/10 bg-white/5 p-12 text-center text-slate-300'>
          <p className='text-xl font-semibold text-white'>No rooms matched your search.</p>
          <p className='mt-4'>Try another filter or search term to discover available suites.</p>
        </div>
      )}
    </div>
  )
}

export default Rooms
