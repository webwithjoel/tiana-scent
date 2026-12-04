import { useState } from 'react'
import { ChevronDown, Gift } from 'lucide-react'
import { products } from '../../data/products'
import { promo } from '../../data/promo'
import { formatNaira } from '../../utils/format'

const slashIds = ['ramz-lattafa','aura-crisp-flower','club-de-nuit-limited','combo-pink-lover','combo-24k-white','yara-amazon']

export default function AnniversarySale({ onProduct }) {
  const [open, setOpen] = useState(false)
  const [group, setGroup] = useState('slashes')
  const slashes = slashIds.map((id) => products.find((product) => product.id === id))
  const mysteries = products.filter((product) => product.category === 'anniversary')

  const displayPrice = (product) => promo.active && product.salePrice ? product.salePrice : product.price

  return (
    <section id="anniversary" className="anniversary-section">
      <div className="anniversary-banner">
        <p className="small-caps">3 YEARS OF TIANA SCENT</p>
        <h2>Our 3rd Anniversary Sale</h2>
        <p>10 days of massive discounts on all perfumes, a free gift on every order, and our mystery box where 3 lucky winners get perfume worth double the value. Limited boxes available.</p>
        <p className="sale-dates">10 to 20 December</p>
        <div className="perk-chips">
          <span>Massive discounts on all perfumes</span>
          <span>Free gift on every order</span>
          <span>Mystery box winners</span>
        </div>
        <button className="button button-gold" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          See the Anniversary Deals <ChevronDown className={open ? 'rotated' : ''} />
        </button>
        <p className="samples-note">Sale prices are samples.</p>
      </div>
      {open && (
        <div className="anniversary-dropdown">
          <div className="deal-tabs">
            <button className={group === 'slashes' ? 'active' : ''} onClick={() => setGroup('slashes')}>Price Slashes</button>
            <button className={group === 'mystery' ? 'active' : ''} onClick={() => setGroup('mystery')}>Mystery Boxes</button>
            <button className={group === 'gift' ? 'active' : ''} onClick={() => setGroup('gift')}>Free Gifts</button>
          </div>
          {group === 'slashes' && (
            <div className="deal-grid">
              {slashes.map((product) => (
                <article className="deal-card" key={product.id}>
                  <img src={`/images/${product.image}`} alt={product.title} />
                  <h3>{product.title}</h3>
                  <div className="deal-prices"><b>{formatNaira(displayPrice(product))}</b>{product.salePrice && <del>{formatNaira(product.price)}</del>}<span>-{Math.round((1 - product.salePrice / product.price) * 100)}%</span></div>
                  <button className="button button-ink" onClick={() => onProduct(product)}>Add to Cart</button>
                </article>
              ))}
            </div>
          )}
          {group === 'mystery' && (
            <div className="deal-grid">
              {mysteries.map((product) => (
                <article className="deal-card" key={product.id}>
                  <img src={`/images/${product.image}`} alt={product.title} />
                  <span className="product-badge">{product.badge}</span>
                  <h3>{product.title}</h3>
                  <b>{formatNaira(product.price)}</b>
                  <button className="button button-ink" onClick={() => onProduct(product)}>Add to Cart</button>
                </article>
              ))}
            </div>
          )}
          {group === 'gift' && (
            <div className="gift-card"><Gift /><h3>Every order gets a free gift. We pick it for you.</h3><p>It will be added to the cart automatically while the anniversary sale is active.</p></div>
          )}
        </div>
      )}
    </section>
  )
}
