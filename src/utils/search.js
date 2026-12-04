import { products, wholesaleProducts } from '../data/products'

export function searchProducts(query) {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return [...products, ...wholesaleProducts].filter((product) =>
    [product.title, product.description, product.category, ...(product.tags || []), ...(product.fragrances || [])]
      .join(' ')
      .toLowerCase()
      .includes(needle)
  )
}
