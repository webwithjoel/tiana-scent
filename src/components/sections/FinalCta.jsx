import { business } from '../../data/business'

export default function FinalCta({ onFindScent, onBook }) {
  return (
    <section className="final-cta">
      <div>
        <h2>Ready to Find Your Signature Scent?</h2>
        <p>Message Tiana on WhatsApp for recommendations, wholesale prices, or to book your makeup and nails.</p>
        <div className="final-actions">
          <a className="button wa-button" href={business.whatsappUrl} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          <button className="button button-gold" onClick={onFindScent}>Find My Scent</button>
          <button className="button button-outline" onClick={onBook}>Book Makeup &amp; Nails</button>
        </div>
      </div>
    </section>
  )
}
