import { createContext, useContext, useState } from 'react'
import { loadStored, saveStored } from '../utils/storage'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => loadStored('tiana-cart', []))
  const updateLines = (next) => {
    setLines(next)
    saveStored('tiana-cart', next)
  }
  const addLine = (line) => updateLines([...lines, line])
  const removeLine = (id) => updateLines(lines.filter((line) => line.id !== id))
  const updateQuantity = (id, quantity) => updateLines(lines.map((line) => line.id === id ? { ...line, quantity } : line))
  const clear = () => updateLines([])
  const value = { lines, addLine, removeLine, updateQuantity, clear }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
