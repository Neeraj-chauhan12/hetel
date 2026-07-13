import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Users, CalendarDays, MessageSquare } from 'lucide-react'

const roomTypes = ['Deluxe', 'Premium', 'Suite', 'Family']

const Booking = () => {
  const [booking, setBooking] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    roomType: 'Deluxe',
    special: '',
  })

  const handleChange = e => {
    const { name, value } = e.target
    setBooking(prev => ({ ...prev, [name]: value }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='container mx-auto px-5 py-24 md:px-8'>
      <div className='grid gap-10 lg:grid-cols-[1.1fr_0.9fr]'>
        <section
          className='space-y-8 rounded-[3rem] border border-white/10 p-10 shadow-premium'
          style={{
            backgroundImage:
              'radial-gradient(circle at top, rgba(201, 162, 39, 0.08), transparent 25%), linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.98))',
          }}
        >
          <div className='space-y-4'>
            <p className='text-sm uppercase tracking-[0.28em] text-accent'>Booking</p>
            <h1 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Reserve your luxury stay with ease.</h1>
            <p className='max-w-2xl leading-8 text-slate-300'>Choose dates, room style, and preferences for a flawless booking experience.</p>
          </div>

          <form className='space-y-6'>
            <div className='grid gap-4 lg:grid-cols-2'>
              <label className='block'>
                <span className='text-sm text-slate-400'>Check-in Date</span>
                <input name='checkIn' value={booking.checkIn} onChange={handleChange} type='date' className='mt-3 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none' />
              </label>
              <label className='block'>
                <span className='text-sm text-slate-400'>Check-out Date</span>
                <input name='checkOut' value={booking.checkOut} onChange={handleChange} type='date' className='mt-3 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none' />
              </label>
            </div>

            <div className='grid gap-4 lg:grid-cols-2'>
              <label className='block'>
                <span className='text-sm text-slate-400'>Adults</span>
                <select name='adults' value={booking.adults} onChange={handleChange} className='mt-3 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none'>
                  {['1', '2', '3', '4'].map(option => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label className='block'>
                <span className='text-sm text-slate-400'>Children</span>
                <select name='children' value={booking.children} onChange={handleChange} className='mt-3 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none'>
                  {['0', '1', '2', '3'].map(option => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            </div>

            <label className='block'>
              <span className='text-sm text-slate-400'>Room Type</span>
              <select name='roomType' value={booking.roomType} onChange={handleChange} className='mt-3 w-full rounded-3xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none'>
                {roomTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>

            <label className='block'>
              <span className='text-sm text-slate-400'>Special Request</span>
              <textarea name='special' value={booking.special} onChange={handleChange} rows='4' placeholder='E.g. late check-in, anniversary setup' className='mt-3 w-full rounded-4xl border border-white/10 bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-500' />
            </label>

            <button type='submit' className='inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>Confirm Booking</button>
          </form>
        </section>

        <aside className='space-y-8'>
          <div className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <p className='text-sm uppercase tracking-[0.28em] text-accent'>Payment Summary</p>
            <div className='mt-8 space-y-5'>
              <div className='rounded-4xl border border-white/10 bg-slate-950/70 p-6'>
                <div className='flex items-center justify-between gap-4'>
                  <div>
                    <p className='text-sm text-slate-400'>Selected Room</p>
                    <p className='mt-2 text-lg font-semibold text-white'>{booking.roomType} Room</p>
                  </div>
                  <p className='text-xl font-semibold text-accent'>$620</p>
                </div>
                <p className='mt-4 text-sm text-slate-400'>Estimated nightly rate based on your selection.</p>
              </div>

              <div className='rounded-4xl border border-white/10 bg-slate-950/70 p-6'>
                <div className='flex items-center gap-3'>
                  <CreditCard size={20} className='text-accent' />
                  <div>
                    <p className='text-sm text-slate-400'>Secure payment</p>
                    <p className='text-white'>Encrypted checkout with trusted processing.</p>
                  </div>
                </div>
              </div>

              <div className='rounded-4xl border border-white/10 bg-slate-950/70 p-6'>
                <div className='flex items-center gap-3'>
                  <Users size={20} className='text-accent' />
                  <div>
                    <p className='text-sm text-slate-400'>Guest count</p>
                    <p className='text-white'>{booking.adults} Adults, {booking.children} Children</p>
                  </div>
                </div>
              </div>

              <div className='rounded-4xl border border-white/10 bg-slate-950/70 p-6'>
                <div className='flex items-center gap-3'>
                  <CalendarDays size={20} className='text-accent' />
                  <div>
                    <p className='text-sm text-slate-400'>Stay dates</p>
                    <p className='text-white'>{booking.checkIn || 'Check-in'} — {booking.checkOut || 'Check-out'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <div className='flex items-center gap-4'>
              <div className='inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-slate-950'>
                <MessageSquare size={20} />
              </div>
              <div>
                <p className='text-sm uppercase tracking-[0.28em] text-accent'>Need Assistance?</p>
                <p className='mt-2 text-lg font-semibold text-white'>Our reservation concierge is available 24/7.</p>
              </div>
            </div>
            <div className='mt-6 space-y-3 text-slate-300'>
              <p>Call +1 (234) 567-890</p>
              <p>Email hello@lumierepalace.com</p>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  )
}

export default Booking
