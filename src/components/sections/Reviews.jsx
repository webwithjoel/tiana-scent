import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { reviews } from '../../data/reviews'

export default function Reviews() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % reviews.length), 5000)
    return () => window.clearInterval(timer)
  }, [])
  const previous = () => setIndex((value) => (value - 1 + reviews.length) % reviews.length)
  const next = () => setIndex((value) => (value + 1) % reviews.length)
  const review = reviews[index]

  return (
    <section id="reviews" className="reviews-section">
      <p className="small-caps">HAPPY SHOPPERS</p>
      <h2>Words From Our Customers</h2>
      <p className="review-subtitle">What our customers say.</p>
      <div className="review-carousel" onTouchStart={(event) => event.currentTarget.dataset.x = event.touches[0].clientX} onTouchEnd={(event) => {
        const start = Number(event.currentTarget.dataset.x)
        const end = event.changedTouches[0].clientX
        if (end - start > 40) previous()
        if (start - end > 40) next()
      }}>
        <button className="carousel-arrow left" onClick={previous} aria-label="Previous review"><ChevronLeft /></button>
        <article className="review-card"><Quote /><p>“{review.text}”</p><b>Verified buyer, {review.location}</b></article>
        <button className="carousel-arrow right" onClick={next} aria-label="Next review"><ChevronRight /></button>
      </div>
      <div className="carousel-dots" aria-label="Choose review">
        {reviews.map((item, dotIndex) => <button key={item.location} className={dotIndex === index ? 'active' : ''} onClick={() => setIndex(dotIndex)} aria-label={`Review ${dotIndex + 1}`} />)}
      </div>
      <p className="sample-reviews">Sample reviews</p>
    </section>
  )
}
