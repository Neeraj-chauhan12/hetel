import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const categories = ['All', 'Hotel', 'Rooms', 'Restaurant', 'Pool', 'Events', 'Garden']

const images = [
  { category: 'Hotel', src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', label: 'Lobby View' },
  { category: 'Rooms', src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80', label: 'Suite Interior' },
  { category: 'Restaurant', src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', label: 'Dining Hall' },
  { category: 'Pool', src: 'https://images.unsplash.com/photo-1508606572321-901ea4437077?auto=format&fit=crop&w=900&q=80', label: 'Rooftop Pool' },
  { category: 'Events', src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', label: 'Ballroom Event' },
  { category: 'Garden', src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', label: 'Garden Terrace' },
  { category: 'Rooms', src: 'https://images.unsplash.com/photo-1505693416388-a0f55b44272d?auto=format&fit=crop&w=900&q=80', label: 'Premium Suite' },
  { category: 'Restaurant', src: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80', label: 'Fine Cuisine' },
]

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [preview, setPreview] = useState(null)

  const filteredImages = images.filter(item => activeCategory === 'All' || item.category === activeCategory)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='space-y-20'>
      <section className='relative overflow-hidden rounded-[3rem] bg-[url(https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-28 text-white md:px-8'>
        <div className='absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/50 to-slate-950/95'></div>
        <div className='relative container mx-auto max-w-3xl space-y-6'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Gallery</p>
          <h1 className='text-5xl font-semibold tracking-tight md:text-6xl'>Visual elegance captured in every corner.</h1>
          <p className='max-w-2xl text-lg leading-8 text-slate-200/90'>Browse through the hotel, rooms, dining, and event spaces with immersive photo stories.</p>
        </div>
      </section>

      <section className='container mx-auto px-5 md:px-8'>
        <div className='flex flex-wrap gap-3'>
          {categories.map(category => (
            <button
              key={category}
              type='button'
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${activeCategory === category ? 'bg-accent text-slate-950' : 'border-white/10 bg-white/5 text-white hover:bg-white/10'}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className='mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4'>
          {filteredImages.map(item => (
            <motion.button
              key={item.src}
              type='button'
              onClick={() => setPreview(item)}
              whileHover={{ scale: 1.01 }}
              className='mb-4 w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-0 text-left shadow-premium'
            >
              <div className='relative overflow-hidden'>
                <img src={item.src} alt={item.label} className='w-full transition duration-500 hover:scale-105' loading='lazy' />
                <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4'>
                  <p className='text-sm uppercase tracking-[0.24em] text-accent'>{item.category}</p>
                  <p className='mt-2 text-lg font-semibold text-white'>{item.label}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {preview && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-5'>
          <div className='relative w-full max-w-5xl overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950'>
            <button onClick={() => setPreview(null)} className='absolute right-5 top-5 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20'>
              <X size={20} />
            </button>
            <img src={preview.src} alt={preview.label} className='h-[80vh] w-full object-cover' />
            <div className='bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent p-8 text-white'>
              <h2 className='text-3xl font-semibold'>{preview.label}</h2>
              <p className='mt-2 text-slate-300'>{preview.category} photography inspired by the hotel’s most curated spaces.</p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default Gallery
