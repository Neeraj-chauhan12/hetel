import { useState } from 'react'
import { motion } from 'framer-motion'
import { Coffee, ForkKnife, Sparkles, CalendarDays, Send } from 'lucide-react'

const mealOptions = [
  { title: 'Breakfast', description: 'Artisan pastries, fresh fruit and curated coffee service.' },
  { title: 'Lunch', description: 'Seasonal lunch plates with vibrant flavors and elegant presentation.' },
  { title: 'Dinner', description: 'Signature tasting menus crafted by our executive chef.' },
  { title: 'Drinks', description: 'Classic cocktails, rare vintages and a refined lounge menu.' },
]

const gallery = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
]

const Dining = () => {
  const [reservation, setReservation] = useState({ name: '', email: '', date: '', guests: '2', time: '19:00' })

  const handleChange = e => {
    const { name, value } = e.target
    setReservation(prev => ({ ...prev, [name]: value }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='space-y-20'>
      <section className='relative overflow-hidden rounded-[3rem] bg-[url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-32 text-white md:px-8'>
        <div className='absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/55 to-slate-950/95'></div>
        <div className='relative container mx-auto max-w-3xl space-y-6'>
          <span className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.28em] text-slate-100'>
            <Sparkles size={16} className='text-accent' /> Fine Dining
          </span>
          <h1 className='text-5xl font-semibold tracking-tight md:text-6xl'>A dining experience tailored for the senses.</h1>
          <p className='max-w-2xl text-lg leading-8 text-slate-200/90'>Our restaurant blends modern elegance, seasonally inspired cuisine, and a dining room that feels both intimate and grand.</p>
        </div>
      </section>

      <section className='container mx-auto px-5 md:px-8'>
        <div className='grid gap-10 lg:grid-cols-[1fr_0.9fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.28em] text-accent'>Culinary Journeys</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>A story of flavors crafted for every meal.</h2>
            <p className='max-w-2xl leading-8 text-slate-300'>From sunrise breakfast rituals to candlelit dinners, each menu is designed to surprise and delight with premium ingredients and refined hospitality.</p>
            <div className='grid gap-4 sm:grid-cols-2'>
              {mealOptions.map(option => (
                <div key={option.title} className='rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-premium'>
                  {/* <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-accent text-slate-950'>
                   <Knife size={20} />
                  </div> */}
                  <h3 className='text-xl font-semibold text-slate-950'>{option.title}</h3>
                  <p className='mt-3 text-slate-300'>{option.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-2'>
              {gallery.map(src => (
                <div key={src} className='overflow-hidden rounded-[2rem] shadow-premium'>
                  <img src={src} alt='Dining' className='h-64 w-full object-cover transition duration-500 hover:scale-105' loading='lazy' />
                </div>
              ))}
            </div>
            <div className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <p className='text-sm uppercase tracking-[0.28em] text-accent'>Chef's Table</p>
              <h3 className='mt-3 text-3xl font-semibold text-slate-950'>Meet our culinary director.</h3>
              <p className='mt-4 leading-7 text-slate-300'>Chef Julian Morrow leads our kitchen with precise technique, creative regional menus, and an enduring passion for premium flavors.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.08),transparent_25%),linear-gradient(180deg,_rgba(15,23,42,0.92),rgba(15,23,42,0.98))] px-5 py-24 md:px-8'>
        <div className='container mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.3em] text-accent'>Online Table Reservation</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Reserve your table for a signature dining evening.</h2>
            <p className='max-w-2xl leading-8 text-slate-300'>Select the perfect date, guest count, and preferred time for a memorable restaurant experience.</p>
          </div>
          <form className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <label className='block text-sm text-slate-400'>Name</label>
              <input name='name' value={reservation.name} onChange={handleChange} className='w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none placeholder:text-slate-500' placeholder='Your name' />

              <label className='block text-sm text-slate-400'>Email</label>
              <input name='email' value={reservation.email} onChange={handleChange} className='w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none placeholder:text-slate-500' placeholder='you@example.com' />

              <label className='block text-sm text-slate-400'>Date</label>
              <input name='date' value={reservation.date} onChange={handleChange} type='date' className='w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none' />

              <label className='block text-sm text-slate-400'>Time</label>
              <input name='time' value={reservation.time} onChange={handleChange} type='time' className='w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none' />
            </div>

            <div className='mt-4 grid gap-4 sm:grid-cols-2'>
              <div>
                <label className='block text-sm text-slate-400'>Guests</label>
                <select name='guests' value={reservation.guests} onChange={handleChange} className='mt-2 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none'>
                  {['2', '3', '4', '5+'].map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className='block text-sm text-slate-400'>Special Request</label>
                <input type='text' className='mt-2 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-slate-950 outline-none placeholder:text-slate-500' placeholder='Dietary preferences' />
              </div>
            </div>

            <button type='submit' className='mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>
              Reserve Table
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>
    </motion.div>
  )
}

export default Dining
