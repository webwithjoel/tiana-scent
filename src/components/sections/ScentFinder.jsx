import { Gift, WalletCards, MessageCircle } from 'lucide-react'

export default function ScentFinder({ onOpen }) {
  return (
    <section id="find-your-scent" className="scent-section">
      <p className="small-caps">PERSONAL RECOMMENDATIONS</p>
      <h2>Not Sure What to Wear? Let Us Pick Your Scent</h2>
      <p className="section-copy">Tell us your budget and the kind of smell you love, and what you want your scent to say. Tiana will personally recommend perfumes just for you, and you will hear back on WhatsApp.</p>
      <div className="scent-points">
        <span><Gift /> Chosen for you</span>
        <span><WalletCards /> Within your budget</span>
        <span><MessageCircle /> Real replies on WhatsApp</span>
      </div>
      <button className="button button-ink" onClick={onOpen}>Find My Scent</button>
    </section>
  )
}
