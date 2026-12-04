import { ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories'

export default function Categories({ onOpen }) {
  return (
    <section id="categories" className="categories-section">
      <div className="section-heading">
        <p className="small-caps">SHOP BY CATEGORY</p>
        <h2>Shop by Category</h2>
        <p>Your scent, your signature.</p>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-card ${category.id === 'makeup-nails' ? 'category-wide' : ''}`}
            onClick={() => category.id === 'makeup-nails'
              ? document.querySelector('#makeup-nails')?.scrollIntoView({ behavior:'smooth' })
              : onOpen(category.id)}
            style={{ backgroundImage:`linear-gradient(180deg, rgb(11 11 11 / 12%), rgb(11 11 11 / 82%)), url(/images/${category.image})` }}
          >
            {category.tag && <span className="category-tag">{category.tag}</span>}
            <div className="category-card-footer">
              <div><h3>{category.name}</h3><span>{category.count}</span></div>
              <ArrowRight aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
