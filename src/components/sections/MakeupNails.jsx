import { Hand, Sparkles } from 'lucide-react'

const options = [
  { name:'Owanbe Glam', price:25000, image:'makeup-owanbe.jpg' },
  { name:'Engagement Look', price:35000, image:'makeup-engagement.jpg' },
  { name:'Wedding / Bridal', price:60000, icon:Sparkles },
  { name:'Casual Makeup', price:15000, image:'makeup-casual.jpg' },
  { name:'Nails', price:8000, icon:Hand },
]

export default function MakeupNails({ onOpen }) {
  return (
    <section id="makeup-nails" className="makeup-section">
      <p className="small-caps">MAKEUP &amp; NAILS</p>
      <h2>Glam Up With Tiana</h2>
      <p className="section-copy">Makeup for owambe, engagement, weddings and everyday glow, plus nails. Choose your look and request your date.</p>
      <div className="makeup-grid">
        {options.map((option) => {
          const Icon = option.icon
          return (
            <button className="makeup-card" key={option.name} onClick={() => onOpen(option.name === 'Nails' ? null : option.name)}>
              {option.image
                ? <img src={`/images/${option.image}`} alt="" />
                : <span className="makeup-icon"><Icon /></span>}
              <strong>{option.name}</strong>
              <span>from ₦{option.price.toLocaleString('en-NG')}</span>
            </button>
          )
        })}
      </div>
      <p className="sample-prices">Sample prices</p>
      <button className="button button-ink" onClick={() => onOpen()}>Book Makeup &amp; Nails</button>
    </section>
  )
}
