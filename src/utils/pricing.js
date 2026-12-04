import { promo } from '../data/promo.js'

export function unitPrice(product, qty = 1) {
  if (product.wholesale && product.tiers) {
    const tier = product.tiers.find((item) => qty >= item.min && (item.max === null || qty <= item.max))
    return tier ? tier.unit : product.tiers[0].unit
  }
  if (promo.active && product.salePrice) return product.salePrice
  return product.price
}

export function lineTotal(product, qty = 1, giftPackaging = false) {
  const safeQty = product.wholesale ? Math.max(6, Number(qty) || 6) : Math.max(1, Number(qty) || 1)
  const unit = unitPrice(product, safeQty)
  return unit * safeQty + (!product.wholesale && giftPackaging ? 1500 * safeQty : 0)
}

export function subtotal(lines) {
  return lines.reduce((sum, line) => sum + lineTotal(line.product, line.quantity, line.giftPackaging), 0)
}
