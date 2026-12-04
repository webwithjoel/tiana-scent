import { ArrowLeft, MessageCircle, X } from 'lucide-react'
import { business } from '../../data/business'
import { wholesaleProducts, products } from '../../data/products'
import { formatNaira } from '../../utils/format'

export default function CategoryPanel({ category, onClose, onProduct }) {
  if (!category) return null
  const categoryProducts = products.filter((product) => product.category === category)
  const title = category === 'mists' ? 'Body Sprays & Mists' : category[0].toUpperCase() + category.slice(1)

  return (
    <div className="category-panel" role="dialog" aria-modal="true" aria-label={title}>
      <div className="panel-header">
        <button className="panel-back" onClick={onClose}><ArrowLeft /> <span>Back</span></button>
        <h2>{title}</h2>
        <button className="panel-close" onClick={onClose} aria-label="Close"><X /></button>
      </div>
      <div className="panel-content">
        {category === 'wholesale' ? (
          <>
            <p className="wholesale-intro">Buying in bulk? Wholesale pricing starts from 6 pieces. The more you buy, the lower the price per piece.</p>
            {wholesaleProducts.map((product) => (
              <article className="wholesale-card" key={product.id}>
                <img src={`/images/${product.image}`} alt={product.title} />
                <div>
                  <h3>{product.title}</h3>
                  <p>Retail <del>{formatNaira(product.retailPrice)}</del></p>
                  <div className="tier-table">
                    {product.tiers.map((tier) => (
                      <span key={tier.min}>{tier.max ? `${tier.min}–${tier.max}` : `${tier.min}+`} pcs · <b>{formatNaira(tier.unit)}</b></span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <a className="button wa-button" href={business.whatsappUrl} target="_blank" rel="noreferrer">Request Full Wholesale List on WhatsApp</a>
          </>
        ) : (
          <div className="product-grid">
            {categoryProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <img src={`/images/${product.image}`} alt={product.title} />
                {product.badge && <span className="product-badge">{product.badge}</span>}
                <div className="product-card-copy">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <b>{formatNaira(product.salePrice || product.price)}</b>
                  <button className="button button-ink" onClick={() => onProduct(product)}>Add to Cart</button>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="panel-help">
          <p>Looking for home fragrance or diffusers? Ask us on WhatsApp.</p>
          <a className="text-wa" href={business.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
