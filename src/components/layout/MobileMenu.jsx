import { MessageCircle } from 'lucide-react'
import { business } from '../../data/business'

const links = [
  ['Home', '#top'], ['Shop Categories', '#categories'], ['Find Your Scent', '#find-your-scent'],
  ['Makeup & Nails', '#makeup-nails'], ['Anniversary Sale', '#anniversary'], ['Meet Tiana', '#meet-tiana'],
  ['Reviews', '#reviews'], ['Contact', '#contact'],
]

export default function MobileMenu({ open, onClose }) {
  if (!open) return null
  return (
    <aside className="mobile-menu" aria-label="Main menu">
      <nav>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={onClose}>{label}</a>
        ))}
        <a href={business.instagram} target="_blank" rel="noreferrer">Instagram</a>
        <a href={business.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
        <a href="#">TikTok · @tiana_scent</a>
      </nav>
    </aside>
  )
}
