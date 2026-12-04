import { business } from '../../data/business'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <img src="/images/logo.png" alt="Tiana Scent" />
      <p>Tiana Scent · Your scent, your signature</p>
      <p>{business.location}</p>
      <a href={business.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp: {business.whatsapp}</a>
      <a href={business.instagram} target="_blank" rel="noreferrer">Instagram: {business.instagramHandle}</a>
      <p>TikTok: {business.tiktok}</p>
      <p className="policy">Payment before delivery. Nationwide delivery.</p>
      <p>© {new Date().getFullYear()} Tiana Scent</p>
    </footer>
  )
}
