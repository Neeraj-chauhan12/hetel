import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, Building2, Coffee, Droplet, Sparkles, ArrowDown, Quote, Gift, MapPin } from 'lucide-react'

const stats = [
  { label: 'Rooms', value: '182' },
  { label: 'Awards', value: '24' },
  { label: 'Destinations', value: '12' },
  { label: 'Satisfied Guests', value: '9.8k+' },
]

const rooms = [
  {
    name: 'Grand Deluxe Suite',
    description: 'City-facing suite with private lounge, marble bath, and panoramic views.',
    price: '$520',
    type: 'Deluxe',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Royal Premium Room',
    description: 'Elegant bedroom with premium amenities and curated concierge service.',
    price: '$620',
    type: 'Premium',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Skyline Suite',
    description: 'Two-bedroom suite with skyline terrace and personalized evening turndown.',
    price: '$890',
    type: 'Suite',
    image: 'https://images.unsplash.com/photo-1505693416388-a0f55b44272d?auto=format&fit=crop&w=1200&q=80',
  },
]

const testimonials = [
  {
    name: 'Sophia Reed',
    text: 'From arrival to departure, every detail felt flawlessly designed. The service is exceptional and the atmosphere is unforgettable.',
    role: 'Travel Editor',
  },
  {
    name: 'Ethan Walker',
    text: 'The suites are lavish, the food is divine, and the view from the rooftop lounge is simply breathtaking.',
    role: 'Executive Guest',
  },
  {
    name: 'Ava Chen',
    text: 'A perfect blend of luxury and calm. The spa treatments were a dream and the staff anticipated every need.',
    role: 'Luxury Traveller',
  },
]

const Home = () => {
  return (
    <div className='relative overflow-hidden'>
      <section className='relative min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_35%),linear-gradient(180deg,_rgba(15,23,42,0.4),rgba(15,23,42,0.96))]'>
        <div className='absolute inset-0 bg-[url(https://images.unsplash.com/photo-1501117716987-c8e6ccf064bc?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center opacity-90'></div>
        <div className='absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-slate-950/95'></div>
        <div className='container relative mx-auto flex min-h-screen flex-col justify-center px-5 py-24 text-white md:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className='max-w-3xl'
          >
            <span className='mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-slate-200'>
              <Star size={16} className='text-accent' />
              5-Star Luxury Retreat
            </span>
            <h1 className='text-5xl font-semibold leading-tight tracking-tight md:text-6xl'>An unforgettable stay in the heart of modern luxury.</h1>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-slate-200/90'>Experience curated interiors, Michelin-inspired dining, and immersive wellness moments wrapped in golden sophistication.</p>
            <div className='mt-10 flex flex-col gap-4 sm:flex-row'>
              <Link to='/booking' className='inline-flex items-center justify-center rounded-full bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>Book Your Stay</Link>
              <Link to='/rooms' className='inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/15'>Explore Rooms</Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'
          >
            {[
              { icon: <Star size={18} />, label: '4.9 Rating', value: 'Exceptional' },
              { icon: <Building2 size={18} />, label: 'Luxury Rooms', value: '182 Suites' },
              { icon: <Coffee size={18} />, label: 'Fine Dining', value: '3 Michelin kitchens' },
              { icon: <Droplet size={18} />, label: 'Swimming Pool', value: 'Rooftop infinity' },
            ].map(({ icon, label, value }) => (
              <div key={label} className='rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl'>
                <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-accent'>{icon}</div>
                <p className='text-sm uppercase tracking-[0.22em] text-slate-300'>{label}</p>
                <p className='mt-4 text-2xl font-semibold text-white'>{value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className='container mx-auto px-5 py-24 md:px-8'>
        <div className='grid gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.24em] text-accent'>Luxury Experience</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Immersive moments designed for elevated leisure.</h2>
            <p className='max-w-xl text-lg leading-8 text-slate-300'>From bespoke concierge service to serene spa rituals, every moment is composed to deliver warmth, privacy, and polished elegance.</p>
            <div className='grid gap-4 sm:grid-cols-2'>
              {['Private dining', 'Spa sanctuary', 'Rooftop sunset', 'Executive lounge'].map(item => (
                <div key={item} className='rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium'>
                  <p className='text-lg font-semibold text-white'>{item}</p>
                  <p className='mt-3 text-sm leading-6 text-slate-300'>Thoughtfully crafted service and atmosphere for refined relaxation.</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className='grid gap-6'>
            {rooms.map(room => (
              <div key={room.name} className='group overflow-hidden rounded-[2rem] shadow-premium'>
                <img src={room.image} alt={room.name} className='h-72 w-full object-cover transition duration-500 group-hover:scale-105' loading='lazy' />
                <div className='surface-strong p-7'>
                  <p className='text-sm uppercase tracking-[0.24em] text-accent'>{room.type}</p>
                  <h3 className='mt-4 text-2xl font-semibold text-white'>{room.name}</h3>
                  <p className='mt-3 text-slate-300'>{room.description}</p>
                  <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>
                    <span className='text-lg font-semibold text-white'>{room.price}/night</span>
                    <Link to='/booking' className='rounded-full bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-950 transition hover:bg-slate-100'>Book Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className='bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.12),transparent_25%),linear-gradient(180deg,_rgba(15,23,42,0.96),rgba(15,23,42,1))] px-5 py-24 md:px-8'>
        <div className='container mx-auto grid gap-14 lg:grid-cols-[1fr_0.8fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.26em] text-accent'>Why Choose Us</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>A sanctuary of service, style, and spectacular settings.</h2>
            <p className='max-w-2xl text-lg leading-8 text-slate-300'>Personalized hospitality, memorable dining, and spaces created to feel intimate, elegant, and effortlessly comfortable.</p>
          </div>
          <div className='grid gap-4 sm:grid-cols-2'>
            {[
              { title: '24/7 Butler Service', text: 'Always available assistance for every request.' },
              { title: 'Signature Wellness', text: 'Spa, gym, and wellness rituals tailored to you.' },
              { title: 'Premium Dining', text: 'Seasonal menus prepared by award-winning chefs.' },
              { title: 'Private Events', text: 'Exclusive spaces for celebrations and business.' },
            ].map(item => (
              <div key={item.title} className='rounde-3xl rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-premium'>
                <h3 className='text-xl font-semibold text-white'>{item.title}</h3>
                <p className='mt-3 text-slate-300'>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='container mx-auto px-5 py-24 md:px-8'>
        <div className='grid gap-10 lg:grid-cols-4'>
          {stats.map(stat => (
            <motion.div key={stat.label} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }} viewport={{ once: true }} className='rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-premium'>
              <p className='text-5xl font-semibold text-white'>{stat.value}</p>
              <p className='mt-4 text-sm uppercase tracking-[0.28em] text-slate-300'>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className='bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.12),transparent_25%),linear-gradient(180deg,_rgba(15,23,42,0.96),rgba(15,23,42,1))] px-5 py-24 md:px-8'>
        <div className='container mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.24em] text-accent'>Gallery Preview</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Explore our most memorable hotel spaces.</h2>
            <p className='max-w-xl text-lg leading-8 text-slate-300'>A curated selection of elegant rooms, vibrant dining, and tranquil retreats for inspiration.</p>
          </div>

          <div className='grid gap-4 sm:grid-cols-2'>
            {['hotel', 'restaurant', 'pool', 'suite'].map((query, index) => (
              <div key={query} className='overflow-hidden rounded-[2rem] shadow-premium'>
                <img
                  src={`https://images.unsplash.com/photo-15${index + 1}471734?auto=format&fit=crop&w=800&q=80`}
                  alt={query}
                  className='h-56 w-full object-cover transition duration-500 hover:scale-105'
                  loading='lazy'
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='container mx-auto px-5 py-24 md:px-8'>
        <div className='space-y-6 text-center'>
          <p className='text-sm uppercase tracking-[0.3em] text-accent'>Testimonials</p>
          <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Stories from guests who returned again and again.</h2>
        </div>

        <div className='mt-12 grid gap-8 lg:grid-cols-3'>
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.name} whileHover={{ y: -8 }} className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <div className='mb-6 flex items-center gap-4'>
                <div className='flex h-16 w-16 items-center justify-center rounded-full bg-accent text-slate-950'>
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className='text-lg font-semibold text-white'>{testimonial.name}</p>
                  <p className='text-sm uppercase tracking-[0.22em] text-slate-400'>{testimonial.role}</p>
                </div>
              </div>
              <p className='text-slate-300 leading-8'>"{testimonial.text}"</p>
              <div className='mt-6 flex items-center gap-2 text-accent'>
                {[...Array(5)].map((_, idx) => <Star key={idx} size={16} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className='relative overflow-hidden rounded-[3rem] border border-white/10 bg-[url(https://images.unsplash.com/photo-1522708323590-1c8f2b6ae731?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-24 text-white md:px-8'>
        <div className='absolute inset-0 bg-black/50'></div>
        <div className='container relative mx-auto grid gap-8 lg:grid-cols-[1fr_0.8fr]'>
          <div className='space-y-6'>
            <p className='text-sm uppercase tracking-[0.24em] text-accent'>Ready for an unforgettable stay?</p>
            <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Reserve a suite that becomes part of your story.</h2>
            <p className='max-w-xl text-lg leading-8 text-slate-200'>Enjoy exclusive offers on suites, dining experiences, and tailored concierge services designed for your perfect getaway.</p>
          </div>
          <div className='flex items-center justify-start'>
            <Link to='/booking' className='inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>Book Now</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
