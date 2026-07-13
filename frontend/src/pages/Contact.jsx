import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock3, ChevronDown } from 'lucide-react'

const faqs = [
  { question: 'Do you offer airport transfers?', answer: 'Yes. Private airport transfer service is available on request with prior notice.' },
  { question: 'Can I request a custom menu?', answer: 'Absolutely. Our culinary team will create a menu tailored to your preferences.' },
  { question: 'Is parking available?', answer: 'We provide valet and self-parking options for guests and visitors.' },
]

const Contact = () => {
  const [activeFaq, setActiveFaq] = useState(null)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='space-y-20'>
      <section className='relative overflow-hidden rounded-[3rem] bg-[url(https://images.unsplash.com/photo-1512917774080-1c8f2b6ae731?auto=format&fit=crop&w=1600&q=80)] bg-cover bg-center px-5 py-28 text-white md:px-8'>
        <div className='absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/55 to-slate-950/95'></div>
        <div className='relative container mx-auto max-w-3xl space-y-6'>
          <p className='text-sm uppercase tracking-[0.28em] text-accent'>Contact</p>
          <h1 className='text-5xl font-semibold tracking-tight md:text-6xl'>Plan your stay with the confidence of expert service.</h1>
          <p className='max-w-2xl text-lg leading-8 text-slate-200/90'>Get in touch with our reservations team, ask about events, or arrange your next luxury getaway.</p>
        </div>
      </section>

      <section className='container mx-auto px-5 md:px-8'>
        <div className='grid gap-10 lg:grid-cols-[1fr_0.75fr]'>
          <div className='space-y-8'>
            <div className='grid gap-4 sm:grid-cols-2'>
              {[
                { icon: <MapPin size={22} />, title: 'Address', details: '123 Lumière Avenue, City Center' },
                { icon: <Phone size={22} />, title: 'Phone', details: '+1 (234) 567-890' },
                { icon: <Mail size={22} />, title: 'Email', details: 'hello@lumierepalace.com' },
                { icon: <Clock3 size={22} />, title: 'Working Hours', details: 'Daily 7:00 AM - 11:00 PM' },
              ].map(item => (
                <div key={item.title} className='rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-premium'>
                  <div className='inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-slate-950'>{item.icon}</div>
                  <h3 className='mt-5 text-xl font-semibold text-white'>{item.title}</h3>
                  <p className='mt-3 text-slate-300'>{item.details}</p>
                </div>
              ))}
            </div>

            <div className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <iframe
                title='Hotel Map'
                className='h-80 w-full rounded-[2rem] border border-white/10'
                src='https://maps.google.com/maps?q=Las%20Vegas&t=&z=13&ie=UTF8&iwloc=&output=embed'
                loading='lazy'
              />
            </div>
          </div>

          <div className='space-y-8'>
            <div className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <p className='text-sm uppercase tracking-[0.28em] text-accent'>Get in Touch</p>
              <h2 className='mt-3 text-4xl font-semibold text-white'>Send a message to our concierge team.</h2>
              <form className='mt-8 space-y-5'>
                <input type='text' placeholder='Full name' className='w-full rounded-3xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none placeholder:text-slate-500' />
                <input type='email' placeholder='Email address' className='w-full rounded-3xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none placeholder:text-slate-500' />
                <textarea rows='5' placeholder='How can we assist you?' className='w-full rounded-3xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none placeholder:text-slate-500' />
                <button type='submit' className='inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-yellow-400'>Send Message</button>
              </form>
            </div>

            <div className='rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-premium'>
              <p className='text-sm uppercase tracking-[0.28em] text-accent'>Frequently Asked</p>
              <h2 className='mt-3 text-3xl font-semibold text-white'>Your most common questions answered.</h2>
              <div className='mt-6 space-y-4'>
                {faqs.map((faq, idx) => (
                  <button
                    key={faq.question}
                    type='button'
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className='w-full rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 text-left transition hover:bg-white/5'
                  >
                    <div className='flex items-center justify-between gap-4'>
                      <span className='font-semibold text-white'>{faq.question}</span>
                      <ChevronDown className={`transition ${activeFaq === idx ? 'rotate-180' : ''}`} />
                    </div>
                    {activeFaq === idx && <p className='mt-4 text-slate-300'>{faq.answer}</p>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Contact
