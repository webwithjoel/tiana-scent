import { useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import MobileMenu from './components/layout/MobileMenu'
import SearchOverlay from './components/layout/SearchOverlay'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import Categories from './components/sections/Categories'
import CategoryPanel from './components/sections/CategoryPanel'
import ScentFinder from './components/sections/ScentFinder'
import ScentFinderModal from './components/flows/ScentFinderModal'
import MakeupNails from './components/sections/MakeupNails'
import BookingModal from './components/flows/BookingModal'
import AnniversarySale from './components/sections/AnniversarySale'
import MeetTiana from './components/sections/MeetTiana'
import Reviews from './components/sections/Reviews'
import FinalCta from './components/sections/FinalCta'
import ProductModal from './components/product/ProductModal'
import CartDrawer from './components/cart/CartDrawer'
import { CartProvider, useCart } from './context/CartContext'

function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [category, setCategory] = useState(null)
  const [scentOpen, setScentOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingLook, setBookingLook] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const { lines, addLine, removeLine, updateQuantity, clear } = useCart()

  const closeOverlays = (except) => {
    if (except !== 'menu') setMenuOpen(false)
    if (except !== 'search') setSearchOpen(false)
  }

  return (
    <>
      <AnnouncementBar />
      <Header
        cartCount={lines.length}
        menuOpen={menuOpen}
        searchOpen={searchOpen}
        onMenu={() => { closeOverlays('menu'); setMenuOpen((value) => !value) }}
        onSearch={() => { closeOverlays('search'); setSearchOpen((value) => !value) }}
        onCart={() => setCartOpen(true)}
      />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onProduct={setSelectedProduct} />
      <main>
        <Hero onFindScent={() => document.querySelector('#find-your-scent')?.scrollIntoView({ behavior: 'smooth' })} />
        <Categories onOpen={setCategory} />
        <ScentFinder onOpen={() => setScentOpen(true)} />
        <MakeupNails onOpen={(look) => { setBookingLook(look || ''); setBookingOpen(true) }} />
        <AnniversarySale onProduct={setSelectedProduct} />
        <MeetTiana />
        <Reviews />
        <FinalCta
          onFindScent={() => setScentOpen(true)}
          onBook={() => { setBookingLook(''); setBookingOpen(true) }}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CategoryPanel category={category === 'wholesale' ? 'wholesale' : category} onClose={() => setCategory(null)} onProduct={setSelectedProduct} />
      <ProductModal
        key={selectedProduct?.id || 'closed-product'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={(line) => {
          addLine(line)
          setSelectedProduct(null)
        }}
      />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} onQuantity={updateQuantity} onRemove={removeLine} onClear={clear} />
      <ScentFinderModal open={scentOpen} onClose={() => setScentOpen(false)} />
      <BookingModal open={bookingOpen} initialLook={bookingLook} onClose={() => setBookingOpen(false)} />
    </>
  )
}

export default function App() {
  return <CartProvider><Storefront /></CartProvider>
}
