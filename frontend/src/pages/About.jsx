import { motion } from 'framer-motion'
import { Award, Briefcase, Globe, HeartHandshake } from 'lucide-react'

const timeline = [
  { year: '2018', title: 'Grand Opening', details: 'Lumière Palace welcomed guests with exquisite suites and signature dining.' },
  { year: '2020', title: 'Wellness Expansion', details: 'Added a serene spa, rooftop pool, and elevated wellness menu.' },
  { year: '2022', title: 'Global Recognition', details: 'Awarded best luxury hotel experience in the region.' },
  { year: '2024', title: 'New Private Villas', details: 'Debuted private villas with bespoke concierge residences.' },
]

const team = [
  { name: 'Amelia Hart', role: 'General Manager' },
  { name: 'Julian Morrow', role: 'Executive Chef' },
  { name: 'Nina Hayes', role: 'Wellness Director' },
]

const awards = [
  'Best Luxury Hotel 2025',
  'Top Culinary Destination 2024',
  'Excellence in Service 2023',
]

const About = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='space-y-20'>
    <section className='relative overflow-hidden rounded-[3rem] bg-[url(https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-32 text-white md:px-8'>
      <div className='absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/55 to-slate-950/95'></div>
      <div className='relative container mx-auto max-w-3xl space-y-6'>
        <p className='text-sm uppercase tracking-[0.28em] text-accent'>About</p>
        <h1 className='text-5xl font-semibold tracking-tight md:text-6xl'>The story behind a modern luxury destination.</h1>
        <p className='max-w-2xl text-lg leading-8 text-slate-200/90'>Lumière Palace blends architectural refinement, thoughtful service, and beautifully composed spaces into a seamless guest experience.</p>
      </div>
    </section>

    <section className='container mx-auto px-5 md:px-8'>
      <div className='grid gap-12 lg:grid-cols-[1fr_0.9fr]'>
        <div className='space-y-6'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Luxury Story</p>
          <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Crafting unforgettable hospitality and graceful design.</h2>
          <p className='max-w-2xl leading-8 text-slate-300'>Founded with a vision to deliver a polished, intimate hotel stay, Lumière Palace offers bespoke service, culinary artistry, and ambient spaces for modern travelers.</p>
        </div>
        <div className='grid gap-4'>
          <div className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <p className='text-sm uppercase tracking-[0.24em] text-accent'>Mission</p>
            <h3 className='mt-3 text-2xl font-semibold text-white'>Hospitality that feels personal, seamless, and inspiring.</h3>
            <p className='mt-4 text-slate-300'>We strive to exceed expectations through attentive service, refined comforts, and memorable culinary moments.</p>
          </div>
          <div className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
            <p className='text-sm uppercase tracking-[0.24em] text-accent'>Vision</p>
            <h3 className='mt-3 text-2xl font-semibold text-white'>To be the premier luxury destination for discerning travelers.</h3>
            <p className='mt-4 text-slate-300'>Our vision includes elegant spaces, exceptional experiences, and a reputation for effortless refinement.</p>
          </div>
        </div>
      </div>
    </section>

    <section className='bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.08),transparent_25%),linear-gradient(180deg,_rgba(15,23,42,0.92),rgba(15,23,42,0.98))] px-5 py-24 md:px-8'>
      <div className='container mx-auto space-y-12'>
        <div className='space-y-6 text-center'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Timeline</p>
          <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Milestones in our journey.</h2>
        </div>
        <div className='grid gap-8 lg:grid-cols-4'>
          {timeline.map(item => (
            <motion.div key={item.year} whileHover={{ y: -6 }} className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <p className='text-sm uppercase tracking-[0.26em] text-accent'>{item.year}</p>
              <h3 className='mt-4 text-2xl font-semibold text-white'>{item.title}</h3>
              <p className='mt-4 text-slate-300'>{item.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className='container mx-auto px-5 md:px-8'>
      <div className='grid gap-12 lg:grid-cols-[1fr_0.8fr]'>
        <div className='space-y-6'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Our Team</p>
          <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>People behind the experiences.</h2>
          <p className='max-w-2xl leading-8 text-slate-300'>Our team combines hospitality expertise, culinary mastery, and wellness leadership to craft every guest experience with precision.</p>
        </div>
        <div className='grid gap-4'>
          {team.map(member => (
            <div key={member.name} className='rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <p className='text-xl font-semibold text-white'>{member.name}</p>
              <p className='mt-2 text-slate-300'>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className='rounded-[3rem] border border-white/10 bg-[url(https://images.unsplash.com/photo-1512917774080-1c8f2b6ae731?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-24 text-white md:px-8'>
      <div className='absolute inset-0 bg-black/50'></div>
      <div className='relative container mx-auto grid gap-8 lg:grid-cols-[1fr_0.8fr]'>
        <div className='space-y-6'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Awards</p>
          <h2 className='text-4xl font-semibold tracking-tight text-white md:text-5xl'>Recognized for exceptional hospitality.</h2>
          <p className='max-w-2xl leading-8 text-slate-200/90'>Honored by leading industry groups for guest satisfaction, culinary excellence, and luxury design.</p>
        </div>
        <div className='grid gap-4'>
          {awards.map(award => (
            <div key={award} className='rounded-[2rem] border border-white/10 bg-white/10 p-6'>
              <div className='inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-slate-950'>
                <Award size={20} />
              </div>
              <p className='mt-4 text-lg font-semibold text-white'>{award}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </motion.div>
)

export default About
