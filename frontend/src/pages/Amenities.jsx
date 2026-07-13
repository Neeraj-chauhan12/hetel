import { motion } from 'framer-motion'
import { Droplet, HeartPulse, Dumbbell, Wifi, Car, Wine, Briefcase, RefreshCcw, Plane, Gamepad } from 'lucide-react'

const amenities = [
  { title: 'Swimming Pool', icon: <Droplet size={24} /> },
  { title: 'Spa Retreat', icon: <HeartPulse size={24} /> },
  { title: 'Gym & Fitness', icon: <Dumbbell size={24} /> },
  { title: 'Free WiFi', icon: <Wifi size={24} /> },
  { title: 'Parking', icon: <Car size={24} /> },
  { title: 'Bar & Lounge', icon: <Wine size={24} /> },
  { title: 'Conference Hall', icon: <Briefcase size={24} /> },
  { title: 'Laundry Service', icon: <RefreshCcw size={24} /> },
  { title: 'Airport Pickup', icon: <Plane size={24} /> },
  { title: 'Kids Zone', icon: <Gamepad size={24} /> },
]

const Amenities = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='space-y-20'>
    <section className='relative overflow-hidden rounded-[3rem] bg-[url(https://images.unsplash.com/photo-1490381575652-7eb7c440ddf2?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-28 text-white md:px-8'>
      <div className='absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/50 to-slate-950/95'></div>
      <div className='relative container mx-auto max-w-3xl space-y-6'>
        <p className='text-sm uppercase tracking-[0.28em] text-accent'>Amenities</p>
        <h1 className='text-5xl font-semibold tracking-tight md:text-6xl'>Luxury hospitality with every indulgent detail.</h1>
        <p className='max-w-2xl text-lg leading-8 text-slate-200/90'>From restorative spa rituals to elevated leisure spaces, our amenities are curated for relaxation and exceptional convenience.</p>
      </div>
    </section>

    <section className='container mx-auto px-5 md:px-8'>
      <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {amenities.map((item, index) => (
          <motion.div key={item.title} whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <div className='inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-slate-950'>{item.icon}</div>
            <h2 className='mt-6 text-2xl font-semibold text-white'>{item.title}</h2>
            <p className='mt-4 text-slate-300'>Enjoy premium access to our signature {item.title.toLowerCase()} and expert service in every space.</p>
          </motion.div>
        ))}
      </div>
    </section>
  </motion.div>
)

export default Amenities
