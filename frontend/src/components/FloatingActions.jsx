import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const FloatingActions = () => (
  <div className='fixed bottom-6 left-6 z-50 flex flex-col gap-4'>
    <a
      href='https://wa.me/9917672322'
      target='_blank'
      rel='noreferrer'
      className='group inline-flex items-center gap-3 rounded-full bg-slate-950/95 px-4 py-3 text-sm font-medium text-white shadow-premium transition hover:bg-slate-900'
    >
      <MessageCircle size={18} className='text-accent transition group-hover:translate-x-1' />
      WhatsApp
    </a>
    <a
      href='tel:+9917672322'
      className='group inline-flex items-center gap-3 rounded-full bg-slate-950/95 px-4 py-3 text-sm font-medium text-white shadow-premium transition hover:bg-slate-900'
    >
      <Phone size={18} className='text-accent transition group-hover:translate-x-1' />
      Call
    </a>
    <Link
      to='/booking'
      className='group inline-flex items-center gap-3 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-slate-950 shadow-premium transition hover:bg-yellow-400'
    >
      Book Now
      <ArrowRight size={16} />
    </Link>
  </div>
)

export default FloatingActions
