import { Trash2 } from 'lucide-react'
import QuantityCounter from '../product/QuantityCounter'
import { formatNaira } from '../../utils/format'
import { lineTotal } from '../../utils/pricing'

export default function CartLine({ line, product, onQuantity, onRemove }) {
  return (
    <article className="cart-line">
      <img src={`/images/${line.image}`} alt={line.title} />
      <div className="cart-line-copy">
        <h3>{line.title}</h3>
        {line.fragrance && <p>{line.fragrance}</p>}
        {line.giftPackaging && <p>Luxury gift packaging</p>}
        {line.note && <p>Note: {line.note}</p>}
        {line.wholesale && <p>Wholesale · {formatNaira(line.unitPrice)} each</p>}
        <QuantityCounter value={line.quantity} min={line.wholesale ? 6 : 1} onChange={(qty) => onQuantity(line.id, qty)} />
        <b>{formatNaira(lineTotal(product, line.quantity, line.giftPackaging))}</b>
      </div>
      <button className="remove-line" onClick={() => onRemove(line.id)} aria-label={`Remove ${line.title}`}><Trash2 /></button>
    </article>
  )
}
