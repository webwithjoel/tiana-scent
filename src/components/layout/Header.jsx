import { Menu, Search, ShoppingBag, X } from 'lucide-react'

export default function Header({ cartCount = 0, onMenu, onSearch, onCart, menuOpen, searchOpen }) {
  return (
    <header className="site-header">
      <button className="icon-button" onClick={onMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <a className="header-logo" href="#top" aria-label="Tiana Scent home">
        <img src="/images/logo.png" alt="Tiana Scent" />
      </a>
      <div className="header-actions">
        <button className="icon-button" onClick={onSearch} aria-label={searchOpen ? 'Close search' : 'Search'}>
          {searchOpen ? <X /> : <Search />}
        </button>
        <button className="icon-button cart-button" onClick={onCart} aria-label={`Cart with ${cartCount} items`}>
          <ShoppingBag />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
