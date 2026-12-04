import { useState } from 'react'
import { Search } from 'lucide-react'
import { searchProducts } from '../../utils/search'
import { formatNaira } from '../../utils/format'
import { unitPrice } from '../../utils/pricing'

export default function SearchOverlay({ open, onClose, onProduct }) {
  const [query, setQuery] = useState('')
  if (!open) return null
  const results = searchProducts(query)
  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <label>
        <Search size={20} />
        <input autoFocus type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search perfumes, mists, combos..." />
      </label>
      {query && (
        <div className="search-results">
          {results.length ? results.map((product) => (
            <button key={product.id} onClick={() => { onProduct(product); onClose() }}>
              <img src={`/images/${product.image}`} alt="" />
              <span><b>{product.title}</b><small>{formatNaira(unitPrice(product, product.wholesale ? 6 : 1))}</small></span>
            </button>
          )) : <p>No products found.</p>}
        </div>
      )}
    </div>
  )
}
