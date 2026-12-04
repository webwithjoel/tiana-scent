import { MessageCircle } from 'lucide-react'
import { business } from '../../data/business'

export default function FloatingWhatsApp() {
  return (
    <a className="floating-whatsapp" href={business.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle fill="currentColor" />
    </a>
  )
}
