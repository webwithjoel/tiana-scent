import { useState } from 'react'
import { X } from 'lucide-react'
import { lineTotal, unitPrice } from '../../utils/pricing'
import { formatNaira } from '../../utils/format'
import { saveStored } from '../../utils/storage'
import QuantityCounter from './QuantityCounter'
import TierTable from './TierTable'
import ImageWithFallback from '../ui/ImageWithFallback'

export default function ProductModal({ product, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(product?.wholesale ? 6 : 1)
  const [fragrance, setFragrance] = useState('')
  const [giftPackaging, setGiftPackaging] = useState(false)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  if (!product) return null
  const safeQuantity = product.wholesale ? Math.max(6, quantity) : Math.max(1, quantity)
  const unit = unitPrice(product, safeQuantity)
  const total = lineTotal(product, safeQuantity, giftPackaging)
  const saving = product.wholesale ? product.retailPrice - unit : 0
  const isFragranceRequired = product.id === 'riggs-sprays' || product.id === 'vanilla-crush'

  const add = () => {
    if (isFragranceRequired && !fragrance) {
      setError('Please choose a fragrance.')
      return
    }
    const line = { id:`${product.id}-${Date.now()}`, productId:product.id, title:product.title, image:product.image, quantity:safeQuantity, fragrance, giftPackaging, note, wholesale:!!product.wholesale, unitPrice:unit }
    saveStored('tiana-pending-cart-line', line)
    onAdd?.(line)
  }

  return (
    <div className="modal-backdrop product-backdrop" role="dialog" aria-modal="true" aria-label={product.title}>
      <div className="product-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <ImageWithFallback className="product-modal-image" src={`/images/${product.image}`} alt={product.title} />
        <div className="product-modal-copy">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          {isFragranceRequired && (
            <fieldset className="fragrance-field"><legend>Choose a fragrance <span>*</span></legend>
              <div className="chip-list">{product.fragrances.map((item) => <button type="button" className={fragrance === item ? 'active' : ''} key={item} onClick={() => setFragrance(item)}>{item}</button>)}</div>
              <small>Not sure? Message us on WhatsApp and we will help you pick.</small>
            </fieldset>
          )}
          {product.wholesale && (
            <div className="wholesale-options">
              <TierTable tiers={product.tiers} quantity={safeQuantity} />
              <p><b>Unit price {formatNaira(unit)}</b>, saving {formatNaira(saving)} per piece compared with retail</p>
              <small>Tell us your fragrance mix on WhatsApp after you order</small>
            </div>
          )}
          {!product.wholesale && (
            <label className="packaging-option"><input type="checkbox" checked={giftPackaging} onChange={(event) => setGiftPackaging(event.target.checked)} /> Luxury gift packaging <b>+{formatNaira(1500)}</b></label>
          )}
          <label className="note-label">Note<textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Tell us anything we should know" /></label>
          <div className="quantity-row"><span>Quantity</span><QuantityCounter value={safeQuantity} min={product.wholesale ? 6 : 1} onChange={setQuantity} /></div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
        <div className="product-modal-bar"><div><span>Live total</span><b>{formatNaira(total)}</b></div><button className="button button-ink" onClick={add}>Add to Cart</button></div>
      </div>
    </div>
  )
}
