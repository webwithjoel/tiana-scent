import { MessageCircle } from 'lucide-react'
import { business } from '../../data/business'

export default function MeetTiana() {
  return (
    <section id="meet-tiana" className="meet-section">
      <div className="owner-portrait"><img src="/images/owner-tiana.jpg" alt="Tiana" /></div>
      <div className="meet-copy">
        <p className="small-caps">YOUR SCENT, YOUR SIGNATURE</p>
        <h2>Meet Tiana</h2>
        <p>Tiana Scent started with one belief: your scent is your signature. Three years on, Tiana still packs every order herself, from a small mist to a ₦300,000-plus order for a customer abroad, and every box leaves wrapped with love. She will help you find a scent that fits your budget and your story, and she also does makeup and nails when you want the full glam.</p>
        <div className="meet-actions">
          <a className="button button-ink" href={business.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /> Message Tiana on WhatsApp</a>
          <a className="button button-outline-dark" href={business.instagram} target="_blank" rel="noreferrer">Follow on Instagram</a>
        </div>
      </div>
    </section>
  )
}
