export default function QuantityCounter({ value, onChange, min = 1 }) {
  return (
    <div className="quantity-counter">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity">−</button>
      <input type="number" min={min} value={value} onChange={(event) => onChange(Math.max(min, Number(event.target.value) || min))} aria-label="Quantity" />
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase quantity">+</button>
    </div>
  )
}
