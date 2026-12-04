import { useState } from 'react'
import { X } from 'lucide-react'
import { products, wholesaleProducts } from '../../data/products'
import { deliveryZones } from '../../data/deliveryZones'
import { promo } from '../../data/promo'
import { formatNaira } from '../../utils/format'
import { lineTotal } from '../../utils/pricing'
import { loadStored, saveStored } from '../../utils/storage'
import { whatsappLink } from '../../utils/whatsapp'
import CartLine from './CartLine'

const checkoutKey = 'tiana-checkout'

export default function CartDrawer({ open, onClose, lines, onQuantity, onRemove, onClear }) {
  const [checkout, setCheckout] = useState(() => loadStored(checkoutKey, { name:'', phone:'', delivery:'Osogbo', address:'', note:'' }))
  const [thankYou, setThankYou] = useState(false)
  const [error, setError] = useState('')
  if (!open) return null

  const resolveProduct = (line) => [...products, ...wholesaleProducts].find((product) => product.id === line.productId)
  const subtotal = lines.reduce((sum, line) => {
    const product = resolveProduct(line)
    return sum + (product ? lineTotal(product, line.quantity, line.giftPackaging) : 0)
  }, 0)
  const zone = deliveryZones.find((item) => item.city === checkout.delivery) || deliveryZones[1]
  const total = subtotal + zone.fee
  const set = (key, value) => {
    const next = { ...checkout, [key]:value }
    setCheckout(next)
    saveStored(checkoutKey, next)
  }
  const submit = () => {
    if (!checkout.name.trim() || !checkout.phone.trim() || (checkout.delivery !== 'Pickup' && !checkout.address.trim())) {
      setError('Please enter your name, phone and address, or choose Pickup.')
      return
    }
    const orderLines = lines.map((line) => {
      const product = resolveProduct(line)
      const detail = [line.fragrance, line.giftPackaging ? 'gift packaging' : ''].filter(Boolean).join(', ')
      const label = line.wholesale ? `${line.title} [Wholesale, ₦${line.unitPrice} each]` : `${line.title}${detail ? ` (${detail})` : ''}`
      return `• ${line.quantity} × ${label} – ${formatNaira(lineTotal(product, line.quantity, line.giftPackaging))}`
    }).join('\n')
    const freeGift = promo.active ? '\n• Free gift (anniversary) – ₦0' : ''
    const message = `Hello Tiana Scent 👋\nI would like to place an order.\n\n*Name:* ${checkout.name}\n*Phone:* ${checkout.phone}\n*Delivery:* ${checkout.delivery === 'Pickup' ? 'Pickup' : 'Delivery'} – ${checkout.delivery}\n*Address:* ${checkout.address || 'Pickup'}\n\n*ORDER*\n${orderLines}${freeGift}\n\nNotes: ${checkout.note || 'None'}\n\nSubtotal: ${formatNaira(subtotal)}\nDelivery (estimated): ${formatNaira(zone.fee)}\n*Total: ${formatNaira(total)}*\n\nI understand payment is made before delivery. Please send your account details. Thank you!`
    window.location.href = whatsappLink(message)
    setThankYou(true)
  }

  return (
    <div className="cart-backdrop" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <aside className="cart-drawer">
        <div className="cart-header"><h2>{thankYou ? 'Order request' : 'Your Cart'}</h2><button onClick={onClose} aria-label="Close cart"><X /></button></div>
        {thankYou ? (
          <div className="cart-thank-you"><div className="thank-mark">✓</div><h3>We have received your order request.</h3><p>Please send the message in WhatsApp to confirm. Payment is made before delivery.</p><button className="button button-ink" onClick={() => { onClear(); setThankYou(false); onClose() }}>Continue shopping</button></div>
        ) : (
          <div className="cart-content">
            {lines.length === 0 ? <p className="empty-cart">Your cart is empty.</p> : lines.map((line) => {
              const product = resolveProduct(line)
              return product ? <CartLine key={line.id} line={line} product={product} onQuantity={onQuantity} onRemove={onRemove} /> : null
            })}
            {promo.active && lines.length > 0 && <div className="free-gift-line"><span>Free gift (anniversary)</span><b>₦0</b></div>}
            {lines.length > 0 && (
              <>
                <label className="cart-field">Estimated delivery<select value={checkout.delivery} onChange={(event) => set('delivery', event.target.value)}>{deliveryZones.map((zoneOption) => <option key={zoneOption.city} value={zoneOption.city}>{zoneOption.city} · {formatNaira(zoneOption.fee)}</option>)}</select></label>
                {zone.estimate && <p className="delivery-estimate">{zone.estimate}</p>}
                {checkout.delivery === 'Pickup' && <p className="delivery-estimate">Pickup · {formatNaira(0)}</p>}
                <div className="checkout-fields">
                  <label>Your name<input value={checkout.name} onChange={(event) => set('name', event.target.value)} /></label>
                  <label>WhatsApp number<input value={checkout.phone} onChange={(event) => set('phone', event.target.value)} /></label>
                  {checkout.delivery !== 'Pickup' && <label>Delivery address<textarea value={checkout.address} onChange={(event) => set('address', event.target.value)} /></label>}
                  <label>Optional note<textarea value={checkout.note} onChange={(event) => set('note', event.target.value)} /></label>
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="cart-totals"><div><span>Subtotal</span><b>{formatNaira(subtotal)}</b></div><div><span>Delivery (estimated)</span><b>{formatNaira(zone.fee)}</b></div><div className="grand-total"><span>Total</span><b>{formatNaira(total)}</b></div></div>
                <p className="cart-policy">Payment before delivery. Account details are sent on WhatsApp when you confirm your order.</p>
                <button className="button wa-button checkout-button" onClick={submit}>Order on WhatsApp</button>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  )
}
